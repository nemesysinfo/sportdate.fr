import "server-only";
import nodemailer from "nodemailer";

export const SITE = process.env.SITE_URL ?? "https://www.sportdate.fr";
const EXPEDITEUR = process.env.SMTP_FROM ?? "SPORTDATE.fr <contact@sportdate.fr>";

/** Envoi via la boîte contact@sportdate.fr (OVH). Sans SMTP_PASS, aucun e-mail n'est envoyé. */
function transport() {
  const pass = process.env.SMTP_PASS;
  if (!pass) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "ssl0.ovh.net",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: process.env.SMTP_USER ?? "contact@sportdate.fr", pass },
  });
}

const echapper = (t: string) =>
  t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Envoie l'e-mail de confirmation. Renvoie true si l'e-mail est parti. */
export async function envoyerConfirmation(d: { email: string; prenom: string | null; ville: string; jeton: string }): Promise<boolean> {
  const t = transport();
  if (!t) return false;
  const lienConfirmer = `${SITE}/confirmation?t=${d.jeton}`;
  const lienDesinscrire = `${SITE}/desinscription?t=${d.jeton}`;
  const bonjour = d.prenom ? `Bonjour ${d.prenom},` : "Bonjour,";
  const texte = `${bonjour}

Merci pour votre préinscription à SPORTDATE.fr, la communauté multisport des sportifs majeurs et célibataires.

Confirmez votre adresse e-mail pour être prévenu(e) de l'ouverture à ${d.ville} :
${lienConfirmer}

Vous n'êtes pas à l'origine de cette demande ? Ignorez ce message, ou supprimez vos données ici :
${lienDesinscrire}

Le sport nous rassemble. La rencontre nous rapproche.
L'équipe SPORTDATE.fr — ${SITE}`;

  const html = `<div style="font-family:Arial,sans-serif;color:#0b2a63;max-width:520px;margin:auto;line-height:1.5">
<p>${echapper(bonjour)}</p>
<p>Merci pour votre préinscription à <strong>SPORTDATE.fr</strong>, la communauté multisport des sportifs majeurs et célibataires.</p>
<p>Confirmez votre adresse e-mail pour être prévenu(e) de l'ouverture à <strong>${echapper(d.ville)}</strong> :</p>
<p style="text-align:center;margin:28px 0"><a href="${lienConfirmer}" style="background:#f26b1d;color:#fff;text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:999px;display:inline-block">Je confirme mon e-mail</a></p>
<p style="font-size:13px;color:#555">Vous n'êtes pas à l'origine de cette demande ? Ignorez ce message, ou <a href="${lienDesinscrire}" style="color:#555">supprimez vos données</a>.</p>
<p style="margin-top:28px;font-weight:bold">Le sport nous rassemble. La rencontre nous rapproche.<br><span style="font-weight:normal">L'équipe SPORTDATE.fr</span></p>
</div>`;

  try {
    await t.sendMail({
      from: EXPEDITEUR,
      to: d.email,
      subject: "Confirmez votre préinscription à SPORTDATE.fr",
      text: texte,
      html,
      headers: { "List-Unsubscribe": `<${lienDesinscrire}>` },
    });
    return true;
  } catch (e) {
    // L'e-mail ne doit jamais faire échouer la préinscription.
    console.error("[email]", e);
    return false;
  }
}
