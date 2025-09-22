import type { FC } from 'react';
import { Link } from 'react-router-dom';
import {
  Button, Card, CardActions, CardContent, Typography,
} from '@mui/material';

import type { Project } from 'features/projects/projectsApi';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: FC<ProjectCardProps> = ({ project }) => (
  <Card
    sx={{
      minHeight: 150,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
    variant="outlined"
  >
    <CardContent>
      <Typography component="h5" variant="h5">{project.name}</Typography>
      <Typography color="text.secondary" sx={{ mb: 1.5 }}>{project.description}</Typography>
    </CardContent>
    <CardActions sx={{ alignItems: 'flex-end' }}>
      <Button component={Link} size="medium" to={`project/${project.id}`}>View</Button>
    </CardActions>
  </Card>
);

export default ProjectCard;
