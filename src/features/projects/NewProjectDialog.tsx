import { type FC } from 'react';
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField,
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';

interface NewProjectDialogProps {
  create: 'project' | 'task';
  open: boolean;
  name: string;
  description: string;
  setName: (s: string) => void;
  setDescription: (s: string) => void;
  onClose: () => void;
  onCreate: () => void;
}

const NewProjectDialog: FC<NewProjectDialogProps> = ({
  open,
  create,
  name,
  description,
  setName,
  setDescription,
  onClose,
  onCreate,
}) => (
  <Dialog fullWidth maxWidth="sm" onClose={onClose} open={open}>
    <DialogTitle>{ create === 'project' ? 'Новый проект' : 'Новая задача' }</DialogTitle>
    <DialogContent>
      <TextField
        autoFocus
        fullWidth
        label="Название"
        margin="dense"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />
      <TextField
        fullWidth
        label="Описание"
        margin="dense"
        multiline
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        value={description}
      />
      {
          create === 'task' && (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker label="Deadline" minDate={dayjs()} sx={{ width: '100%' }} />
          </LocalizationProvider>
          )
      }
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Отмена</Button>
      <Button onClick={onCreate} variant="contained">
        Создать
      </Button>
    </DialogActions>
  </Dialog>
);

export default NewProjectDialog;
