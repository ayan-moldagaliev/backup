import { type FC } from 'react';
import { Grid } from '@mui/material';

import ProjectCard from 'features/projects/ProjectCard';
import type { Project } from 'features/projects/projectsApi';

interface ProjectCardProps {
  projects: Project[];
}

const ProjectsGrid: FC<ProjectCardProps> = ({ projects }) => (
  <Grid container spacing={2}>
    {projects.map((project) => (
      <Grid key={project.id} size={4}>
        <ProjectCard project={project} />
      </Grid>
    ))}
  </Grid>
);

export default ProjectsGrid;
