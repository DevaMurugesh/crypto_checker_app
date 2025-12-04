import { useEffect, useState } from "react"
import { fetchCryptos } from "../Api/coinGecko"
import { CryptoCard } from "../Components/CryptoCard"

export const Home =()=>{

    const[cryptoList,SetcryptoList]=useState([])
    const[filterList,SetFilterList]=useState([])
    const[isLoading,SetisLoading]=useState(true)
    const[viewMode,SetviewMode]=useState("grid")
    const[sortBy,SetsortBy]=useState("market_cap_rank")
    const[searchQuery,SetSearchQuery]=useState("")

    useEffect (()=>{
        const intervel = setInterval(fetchCryptodata,30000)

        return ()=> clearInterval(intervel)
    },[])

    useEffect (()=>{
        FilterandSort()
    },[sortBy,cryptoList,searchQuery])

    const fetchCryptodata = async ()=>{
        try{
            const data = await fetchCryptos()
            SetcryptoList(data)
        } catch(err){
            console.log("error fectching crypto: ",err)
        }finally{
            SetisLoading(false)
        }
    }

    const FilterandSort =()=>{
        let filterd =cryptoList.filter((crypto)=>
        crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
        )


        filterd.sort((a,b)=>{
            switch (sortBy){
                case "name":
                    return a.name.localeCompare(b.name)        
                case "price":
                    return a.current_price - b.current_price
                case "price_desc":
                    return b.current_price - a.current_price
                case "change":
                    return a.price_change_percentage_24h - b.price_change_percentage_24h
                case "market_cap":
                    return a.market_cap - b.market_cap
                default:
                    return a.market_cap_rank - b.market_cap_rank
                }
        })

        SetFilterList(filterd)
    }


    return(

         <div className="app">

        <header className="header">
            <div className="header-content">
                <div className="logo-section">
                    <h1>Crypto Checker</h1>
                    <p>Real-Time cryptocurrency prices and market data</p>
                </div>
                <div className="search-section">
                    <input type="text" 
                    placeholder="Find Crypto here..." 
                    className="search-input"
                    onChange={(e)=>SetSearchQuery(e.target.value)}
                    value={searchQuery}/>
                </div>
            </div>
        </header>

         <div className="controls">
        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e)=>SetsortBy(e.target.value)}>
            <option value="market_cap_rank">Rank</option>
            <option value="name">Name</option>
            <option value="price">Price (Low to High)</option>
            <option value="price_desc">Price (High to Low)</option>
            <option value="change">24h Change</option>
            <option value="market_cap">Market Cap</option>
          </select>
            </div>
            <div className="view-toggle">
                <button className={viewMode === "grid" ? "active" : ""} 
                onClick={()=>SetviewMode("grid")}>GRID</button>
                <button className={viewMode === "list" ? "active" : ""} 
                onClick={()=>SetviewMode("list")}>LIST</button>
            </div>
        </div>

        {isLoading ? (
            <div className="loading">
                <div className="spinner"/>
                <p>loading crypto data...</p>
                 </div>
        ) : (
            <div  className={`crypto-container ${viewMode}`}>
                {filterList.map((crypto,key)=>(
                    <CryptoCard crypto={crypto} key={key}/>
                ))}
            </div>
        )}
        <footer className="footer">
        <p>Data provided by CoinGecko API • Updated every 30 seconds</p>
      </footer>
    </div>
        )
    }
