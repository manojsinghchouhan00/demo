import AboutClass from './classComponet/AboutClass';
import Dashboard from './classComponet/Dashboard';
import HomeClass from './classComponet/HomeClass'
import AboutFun from './funcComponet/AboutFun';
import HomeFun from './funcComponet/HomeFun';
import { Data } from './classComponet/Data';

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LifeCycleMethod from './classComponet/lifeCycleMethod';
import GetOneCard from './classComponet/GetOneCard';
import FormsData from './classComponet/FormsData';
import AddUser from './page/AddUser';
import UseReff from './funcComponet/useReff';
import { createContext, useCallback, useMemo, useState } from 'react';
import UseReducerHooks from './funcComponet/UseReducerHooks';
import UseCallbackFunction from './funcComponet/UseCallbackFunction';
import TailwindKart from './funcComponet/TailwindKart';
import "./App.css"

export const userData = createContext();

let arr = new Array(10000000).fill(0).map((ele, i) => {
  return {
    indexData: i,
    isTrue: i === 10000000
  }
})

function App() {

  const [count, setCount] = useState(0)
  const [names, setNames] = useState("Muskan");

  // console.log("Array , ", arr)

  // const magicalnum = arr.find((ele)=>ele.isTrue===true,console.log(arr));
  const magicalnum = useMemo(() => { arr.find((ele) => ele.isTrue === true, console.log(arr)) }, []);

  let name = "Ajay";
  let color = "yellow"

  // Use call back hooks
  // const getData = () => {
  //   console.log("Get data");
  //   return 50;
  // }

  const getData = useCallback(() => {
    // console.log("Get data");
    return 50;
  }, []);

  // Use memo back hooks





  return (
    <BrowserRouter>
      <userData.Provider value={[count, setCount, names, setNames]}>
        <Dashboard />
        <h1>The heading of indore</h1>
        <hr />
        <UseCallbackFunction name={name} getData={getData} />
        <hr />
        <h1 className="text-3xl font-bold underline">Count value : {count} , and name is a {name}</h1>
        <button onClick={() => setCount(count + 100)}>Click</button>
        <hr />
        <Routes>
          <Route path='/' element={<HomeClass count={count} />} />
          <Route path='/aboutclass' element={<AboutClass name={name} />} />
          <Route path='/homefun' element={<HomeFun color={color} />} />
          <Route path='/aboutfun' element={<AboutFun />} />
          <Route path='/lcm' element={<LifeCycleMethod name="Avinash" />} />
          <Route path='/god' element={<GetOneCard />} />
          <Route path='/god/:pid' element={<GetOneCard />} />
          <Route path='/data' element={<Data />} />
          <Route path='/formsdata' element={<FormsData />} />
          <Route path='/useref' element={<UseReff />} />

          <Route path='/adduser' element={<AddUser />} />
          <Route path='/reducer' element={<UseReducerHooks />} />
          <Route path='/tkart' element={<TailwindKart />} />


          <Route path='*' element={<h1>404 PAGE NOT FOUND...</h1>} />
        </Routes>
      </userData.Provider>

    </BrowserRouter>
  );
}

export default App;
