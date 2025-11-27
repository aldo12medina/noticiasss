import NewsForm from '../components/NewsForm';

function FormNews(){
  return (
    <div>
      <NewsForm onSaved={() => alert('Noticia guardada correctamente')} />
    </div>
  )
}

export default FormNews;
