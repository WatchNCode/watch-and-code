function ContactForm() {
  return (
    <section className="contact">
      <h2>كلّمني</h2>
      <form>
        <label htmlFor="name">اسمك</label>
        <input type="text" id="name" placeholder="اكتب اسمك" />
        <label htmlFor="message">رسالتك</label>
        <textarea id="message"></textarea>
        <button type="submit">ابعت</button>
      </form>
    </section>
  );
}

export default ContactForm;
