import { useState } from 'react';
import EditNewsForm from '../components/EditNewsForm';

function EditNews({ newsId, onBack }){
  const [isEditing, setIsEditing] = useState(true);

  return (
    <div>
      {isEditing ? (
        <EditNewsForm 
          newsId={newsId} 
          onSaved={() => {
            alert('Noticia actualizada correctamente');
            onBack();
          }}
          onCancel={onBack}
        />
      ) : null}
    </div>
  )
}

export default EditNews;
