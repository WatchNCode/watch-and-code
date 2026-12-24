function ProjectList({ projects }) {
  return (
    <section>
      <h2>مشاريعي</h2>
      <ol>
        {projects.map((project) => (
          <li key={project.url}>
            <a href={project.url}>{project.title}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default ProjectList;
