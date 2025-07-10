import { useState, useEffect } from 'react';
import type { KanbanCard, KanbanStatus } from '../types/kanban';

const API_URL = 'http://localhost:8080/api/issues';

export function useKanban() {
  const [cards, setCards] = useState<KanbanCard[]>([]);

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => setCards(data.issues.map((card: KanbanCard) => ({
        ...card,
        id: card.id ?? null,
        status: card.status.toLowerCase(),
      } as KanbanCard)
    )))
      .catch(error => console.error('Erreur lors du chargement des cartes:', error));
  }, []);

  const addCard = (title: string, description: string, status: KanbanStatus) => {
    const newCard: KanbanCard = {
      id: null,
      title,
      description,
      status,
    };

    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newCard)
    })
      .then(response => response.json())
      .then(data => setCards(prev => [...prev, data]))
      .catch(error => console.error('Erreur lors de l\'ajout de la carte:', error));
  };


  const deleteCard = (id: string) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
      .then(() => setCards(prev => prev.filter(card => card.id !== id)))
      .catch(error => console.error('Erreur lors de la suppression de la carte:', error));
  };

  const getCardsByStatus = (status: KanbanStatus) => {
    return cards.filter(card => card.status === status);
  };

  return {
    cards,
    addCard,
    deleteCard,
    getCardsByStatus
  };
}
