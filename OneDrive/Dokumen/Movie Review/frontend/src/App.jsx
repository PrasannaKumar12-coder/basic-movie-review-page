import { Suspense, lazy } from "react";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";


const MovieList = lazy(() => import("./components/movieList/movieList"));
const NewMovie = lazy(() => import("./components/newMovie/newMovie"));


function App() {


  return (
    <>
    <BrowserRouter>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/newmovie" element={<NewMovie />} />
        </Routes>
      </Suspense>
      </BrowserRouter>

    </>
  );
}

export default App;