import { useState } from 'react';
import NewsCarousel from '../components/NewsCarousel';
import EditNewsForm from '../components/EditNewsForm';

function Inicio(){
  const [editingId, setEditingId] = useState(null);

  if (editingId) {
    return (
      <div>
        <EditNewsForm 
          newsId={editingId} 
          onSaved={() => {
            alert('Noticia actualizada correctamente');
            setEditingId(null);
          }}
          onCancel={() => setEditingId(null)}
        />
      </div>
    );
  }

  return (
    <div>
      <h2>Bienvenido al portal de noticias</h2>
      <NewsCarousel onEdit={(id) => setEditingId(id)} />
    </div>
  )
}

export default Inicio;
