import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  IconButton,
  Typography
} from '@mui/material';
import { Close as CloseIcon, Delete as DeleteIcon } from '@mui/icons-material';
import type { KanbanCard } from '../types/kanban';

interface CardModalProps {
  card: KanbanCard | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<KanbanCard>) => void;
  onDelete: (id: string) => void;
}

export function CardModal({ card, open, onClose, onUpdate, onDelete }: CardModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  React.useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
      setIsEditing(false);
    }
  }, [card]);

  const handleSave = () => {
    if (card && card.id && title.trim()) {
      onUpdate(card.id, {
        title: title.trim(),
        description: description.trim()
      });
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (card && card.id) {
      onDelete(card.id);
      onClose();
    }
  };

  const handleClose = () => {
    setIsEditing(false);
    onClose();
  };

  if (!card) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {isEditing ? (
          <TextField
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ mr: 2 }}
          />
        ) : (
          <Typography variant="h6">{card.title}</Typography>
        )}
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Status: {card.status.toUpperCase()}
          </Typography>
        </Box>

        {isEditing ? (
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            rows={4}
            fullWidth
            variant="outlined"
          />
        ) : (
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Description:
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {card.description || 'Aucune description'}
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'space-between' }}>
        <Button
          onClick={handleDelete}
          color="error"
          startIcon={<DeleteIcon />}
        >
          Supprimer
        </Button>
        
        <Box>
          {isEditing ? (
            <>
              <Button onClick={() => setIsEditing(false)} sx={{ mr: 1 }}>
                Annuler
              </Button>
              <Button onClick={handleSave} variant="contained">
                Sauvegarder
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} variant="contained">
              Modifier
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
}
