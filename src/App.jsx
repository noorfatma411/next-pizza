import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';

import Home from './pages/Home';
import Layout from './components/Layout';
import Cart from './pages/Cart';
import Order from './pages/Order';
import Menu from './pages/Menu';

import store from './redux/store';
import Login from './pages/Login';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order" element={<Order />} />
            <Route path="/login" element={<Login />} />
        
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
