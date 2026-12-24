function Header({ name }) {
  return (
    <header>
      <img src="/avatar.svg" alt={"صورة " + name} width="150" />
      <h1>{name}</h1>
      <p>
        بتعلّم برمجة المواقع، وبحب أعمل <strong>مشاريع صغيرة</strong>.
      </p>
    </header>
  );
}

export default Header;
