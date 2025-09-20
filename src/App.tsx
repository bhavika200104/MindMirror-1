import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import JournalPage from './pages/JournalPage';
import MeditationPage from './pages/MeditationPage';
import ResourcesPage from './pages/ResourcesPage';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/journal" component={JournalPage} />
            <Route path="/meditation" component={MeditationPage} />
            <Route path="/resources" component={ResourcesPage} />
          </Switch>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;