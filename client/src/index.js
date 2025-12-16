import './css/style.css';
import '@fortawesome/fontawesome-free/css/all.css';
import Modal from './components/Modal';
import IdeaForm from './components/IdeaForm';
import IdeaList from './components/IdeaList';

const ideaList = new IdeaList();        // 1. tạo instance IdeaList
const modal = new Modal();              // 2. modal
const ideaForm = new IdeaForm(ideaList); // 3. truyền ideaList vào form
