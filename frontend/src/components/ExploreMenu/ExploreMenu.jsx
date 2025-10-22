import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/frontend_assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className="explore-menu" id="explore-menu">
            <h1>Explore Our Menu</h1>
            <p className='explore-menu-text'>Browse our curated selection of chef-crafted dishes, seasonal specials, and crowd favorites — filter by cuisine or dietary preferences to build the perfect meal. From quick bites to family feasts, each item includes clear descriptions, photos, and real-time availability so ordering is easy and delicious.</p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                    return (
                        <div onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)}
                            key={index}
                            className="explore-menu-list-item">
                            <img className={category === item.menu_name ? "active" : ""}
                                src={item.menu_image} alt="" />
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu
