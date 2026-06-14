import dayjs from "dayjs"


import { navIcons, navLinks } from "#constants"

const Navbar = () => {
  return (
    <nav className="">
        <div className="">
            <img src="/images/logo.svg" alt="logo" className="" />
            <p className="font-bold">Dhiraj's PortFolio</p>

            <ul className="">
                {
                  navLinks.map(({id,name})=>(<li className="" key={id}><p className="">{name}</p></li>))
                }
            </ul>
        </div>

        <div className="">
            <ul className="">
                {navIcons.map(({id,img})=>(<li key={id}><img src={img} alt={`icon-${id}`} className="icon-hover" /></li>))}
            </ul>

            <time>{dayjs().format('ddd MMM D h:mm A')}</time>
        </div>
    </nav>
  )
}
export default Navbar