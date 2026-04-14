import { MailtrapClient } from "mailtrap";
export const sendEmail = async (to: string, subject: string, body: string) => {

 const client = new MailtrapClient({
    token: process.env.MAILTRAP_TOKEN as string,
    testInboxId: 4519963,
    // accountId:  2675596
  });

  const sender = {
    email: "hello@example.com",
    name: "Mailtrap Test",
  };
  const recipients = [
    {
      email: to
    }
  ];

  await client
    .send({
      from: sender,
      to: recipients,
      subject,
      text: body,
      category: "Integration Test",
    })
    .then(console.log, console.error);
};