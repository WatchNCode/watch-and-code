function SkillList({ skills }) {
  return (
    <section>
      <h2>بعرف إيه</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default SkillList;
