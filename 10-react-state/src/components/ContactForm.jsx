import { useState } from "react";

function ContactForm() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [isError, setIsError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "" || message.trim() === "") {
      setReply("اكتب اسمك ورسالتك الأول");
      setIsError(true);
      return;
    }

    setCount(count + 1);
    setReply("شكراً يا " + name.trim() + "، رسالتك وصلت");
    setIsError(false);
    setName("");
    setMessage("");
  }

  return (
    <section className="contact">
      <h2>كلّمني</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">اسمك</label>
        <input
          type="text"
          id="name"
          placeholder="اكتب اسمك"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <label htmlFor="message">رسالتك</label>
        <textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        ></textarea>
        <button type="submit">ابعت</button>
      </form>
      {reply !== "" && <p className={isError ? "error" : "success"}>{reply}</p>}
      {count > 0 && <p>الرسايل اللي وصلت: {count}</p>}
    </section>
  );
}

export default ContactForm;
