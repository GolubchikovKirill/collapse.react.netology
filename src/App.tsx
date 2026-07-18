import Collapse from './components/Collapse/Collapse';
import './App.css';

function App() {
  return (
    <div className="container py-5">
      <h1 className="mb-4">Collapse</h1>

      <Collapse>
        Это содержимое collapse компонента. Здесь может быть любой контент: текст, изображения,
        другие компоненты. Компонент должен плавно разворачиваться и сворачиваться при клике на
        кнопку.
      </Collapse>

      <div className="mt-5">
        <Collapse collapsedLabel="Показать детали" expandedLabel="Скрыть детали">
          Пример с кастомными подписями кнопки, переданными через props.
        </Collapse>
      </div>
    </div>
  );
}

export default App;
