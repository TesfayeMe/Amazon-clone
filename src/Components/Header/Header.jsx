import React, { useContext } from 'react'
import classes from './Header.module.css'
import { SlLocationPin } from 'react-icons/sl'
import { BsSearch } from 'react-icons/bs'
import { BiCart } from 'react-icons/bi'
import LowerHeader from './LowerHeader'
import {Link} from 'react-router-dom'
import { DataContext } from '../DataProvider/DataProvider'
import {auth} from '../../Utility/firebase'
const Header = () => {
    const [{user, basket}, dispatch] = useContext(DataContext);
   const totalItem = basket?.reduce((amount, item) =>{
    return item.amount + amount
   }, 0)
  return (
    <section className={classes.fixed}>
        <section >
            <div className={classes.header_container}>
                <div className={classes.logo_container}>
                    <Link to="/">
                        <img src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" alt="Amazon Logo" /></Link>
                        <div className={classes.delivery}>
                         <span>
                                {/* icon */}
                                <SlLocationPin />
                            </span>
                        <div>
                           <p>Delivered to</p>
                           <span>Ethipia</span>
                        </div>
                        </div>
                </div>
                <div className={classes.search}>
                    {/* Search */}
                    <select name='' id=''>
                        <option value='all'>All</option>

                    </select>
                    <input type='text' name='' id='' placeholder='Search product' />
                    {/* icon */}
                    <BsSearch size={38} />
                </div>
                {/* Right side */}
                    <div className={classes.order_container}>
                        <Link to='' className={classes.langauge}><img src='https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg' alt='flag' />
                        <select>
                            <option value='en'>EN</option>
                            <option value='am'>AM</option>
                        </select>
                        </Link>
                    <Link to={!user && '/auth'}>
                        <div>
                         <div>
                            <>
                            
{user ? ( // Move the question mark up and wrap the whole logic in one parentheses block
  <>
    <p>Hello {user.email.split('@')[0]}</p>
    <span onClick={()=>auth.signOut()}>Sign Out</span>
  </>
) : (
  <>
    <p>Sign in</p>
    <span>Account & Lists</span>
  </>
)}
                            
                            </>
                         </div>
                        </div>
                    
                    </Link>
                    <Link to='/orders'>
                        <div>
                            <p>Returns</p>
                            <span>& Orders</span>
                        </div>
                    </Link>
                    <Link to='/cart' className={classes.cart}>
                            <BiCart size={35}/>
                            <span>{totalItem}</span>
                    </Link>
                </div>
            </div>
        </section>
        <LowerHeader />
    </section>
  )
}

export default Header