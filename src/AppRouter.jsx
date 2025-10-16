import { Routes, Route } from "react-router";
import { Home } from "./pages/Home";
import {Projects} from "./pages/Projects"
import {About} from "./pages/About"
import {Contact} from "./pages/Contact"

const AppRouter = () => {
	return(
	<Routes>
		<Route path="/" element={<Home/>}></Route>
		<Route path="/projects" element={<Projects/>}></Route>
		<Route path="/about" element={<About/>}></Route>
		<Route path="/contact" element={<Contact/>}></Route>
	</Routes>
	)
}

export {AppRouter}