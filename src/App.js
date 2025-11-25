//import logo from './logo.svg';
import './App.css';
// import ReducerCounter from './Reducer/ReducerCounter';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
// import UseContextDemo from './PropDrilling/UseContextDemo';
// import PropDrillingDemo from './PropDrilling/PropDrillingDemo';
// import Task1 from './UseState/Task1';
/* import { Book3 } from './Book3';
 
import BookList from  './BookList';
import BookList2 from './BookList2';
import { BookList3 } from './BookList3'; */
// import UseStateData from './UseState/UseStateData';
// import UseStateData01 from './UseState/UseStateData01';
// import UseStateArrayOfObjects from './UseState/UseStateArrayOfObjects';
// import UseEffectData from './UseEffect/UseEffectData';
// import UseEffectGitHub from './UseEffect/UseEffectGitHub';
// import ControlInoutFrom from './Forms/ControlInoutFrom';
// import MultiInputform from './Forms/MultiInputform';
// import UseRefDemo from './UseRefHook/UseRefDemo';
import Main from './Routing/Main';
import Feedback from './Routing/Feedback';
import About from './Routing/About';
import Product from './Routing/Product';
import AllProduct from './ShoppingCart/AllProduct';
function App() {
  return (
    <div className='main_div'>
      <BrowserRouter>
        <Routes>
          {/* <Route path='/' element={<h1>Hello this will occur at/</h1>}/>
          <Route path='/Home' element={<h1>Hello this will occur at Home component</h1>}/>
          <Route path='/about' element={<h1>Hello this will occur at about component</h1>}/> */}
          <Route path='/' element = {<Main></Main>}>
            <Route path='/feedback' element = {<Feedback></Feedback>}></Route>
            <Route path='/about' element = {<About></About>}></Route>
            <Route path='/product' element = {<Product></Product>}></Route>
            <Route path='/allproduct' element = {<AllProduct></AllProduct>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
      {/*<h1>IT Vedant</h1>
      <Initial/>
      <Myself></Myself>
      <Arrow_funct></Arrow_funct>*/}
      {/* <BookList/> */}
      {/* <BookList2/> */}
      {/* <BookList3/> */}
      {/* <UseStateData/> */}
      {/* <UseStateData01/> */}
      {/* <Task1></Task1> */}
      {/* <UseStateArrayOfObjects/> */}
      {/* <UseEffectData/> */}
      {/* <UseEffectGitHub/> */}
      {/* <ControlInoutFrom></ControlInoutFrom> */}
      {/* <MultiInputform></MultiInputform> */}
      {/* <UseRefDemo></UseRefDemo> */}
      {/* <PropDrillingDemo></PropDrillingDemo> */}
      {/* <UseContextDemo></UseContextDemo> */}
      {/* <ReducerCounter></ReducerCounter> */}
    </div>
  );
}

/*function Initial(){
  return(
    <div style={{color:'red',backgroundColor:'pink'}}>
      <p>Here you will only get placement !!</p>
    </div>
  );
}

var Myself = function(){
  return(
    <div>
      <p>Anonymous function</p>
    </div>
  )
}

var Arrow_funct = function(){
    return(
      <div>
        <p>Arrow Function Calling</p>
      </div>
    )
}*/
export default App;
