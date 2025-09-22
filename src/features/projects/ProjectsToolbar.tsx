import type { FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { Box } from '@mui/material';
import Fab from '@mui/material/Fab';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

const ProjectsToolbar: FC<{
  limit: number;
  setLimit: (n: number) => void;
  onAddClick: () => void;
}> = ({ limit, setLimit, onAddClick }) => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginBottom: 2,
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ minWidth: 60 }}>
        <FormControl size="small">
          <InputLabel id="limit-label">Sz.</InputLabel>
          <Select
            id="limit-select"
            label="Pagination"
            labelId="limit-label"
            onChange={(e) => setLimit(Number(e.target.value))}
            value={String(limit)}
          >
            <MenuItem value="9">9</MenuItem>
            <MenuItem value="18">18</MenuItem>
            <MenuItem value="21">21</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Fab color="primary" onClick={onAddClick} size="small">
        <AddIcon />
      </Fab>
    </Box>
  </Box>
);

export default ProjectsToolbar;
