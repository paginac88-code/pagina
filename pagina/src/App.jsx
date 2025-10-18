import React from 'react';
import PaginaPrincipal from './Pages/pagina.jsx';
import {Router, BrowserRouter, Route} from 'react-router-dom'

function App() {

  return (  
    <>
      <BrowserRouter>
        <Router>
          <Route exact path='/' component={PaginaPrincipal}/>
        </Router>
      </BrowserRouter>
    </>
  )
}

export default App
