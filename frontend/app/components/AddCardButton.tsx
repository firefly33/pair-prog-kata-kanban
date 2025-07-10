import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Fab
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import type { KanbanStatus } from '../types/kanban';

interface AddCardButtonProps {
  status: KanbanStatus;
  onAddCard: (title: string, description: string, status: KanbanStatus) => void;
}

export function AddCardButton({ status, onAddCard }: AddCardButtonProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTitle('');
    setDescription('');
  };

  const handleSubmit = () => {
    if (title.trim()) {
      onAddCard(title.trim(), description.trim(), status);
      handleClose();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit();
    }
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        <Fab
          size="small"
          color="primary"
          onClick={handleOpen}
          sx={{ 
            width: '100%',
            borderRadius: 2,
            height: 40
          }}
        >
          <AddIcon />
        </Fab>
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          Ajouter une nouvelle carte
        </DialogTitle>
        
        <DialogContent>
          <TextField
            autoFocus
            label="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            variant="outlined"
            margin="normal"
            onKeyPress={handleKeyPress}
            required
          />
          
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            variant="outlined"
            margin="normal"
            multiline
            rows={3}
            onKeyPress={handleKeyPress}
            placeholder="Description optionnelle..."
          />
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose}>
            Annuler
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained"
            disabled={!title.trim()}
          >
            Ajouter
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
