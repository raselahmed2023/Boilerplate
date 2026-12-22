// How the API sends email. The rest of the code knows only this interface.
export interface Mail {
  to: string;
  subject: string;
  text: string;
}

export interface Mailer {
  send(mail: Mail): Promise<void>;
}

// Prints the mail instead of sending it. For a real product, write another Mailer
// that calls your mail service, and use it in server.ts.
export const consoleMailer: Mailer = {
  async send({ to, subject, text }) {
    console.log(`\n--- Mail to ${to}: ${subject}\n${text}\n---\n`);
  },
};
