import { useState, useEffect } from 'react'

function App() {
  //const [loggedIn, setLoggedIn] = useState(false)
  const [geckos, setGeckos] = useState([])
  let loggedIn = false

  useEffect(() => {
    GetGeckos()
  },[])

  async function Login() {
    const response = await fetch('http://127.1.1.1:3000/login', {
      method: "POST",
      headers: {
        'Content-Type': 'Application/JSON'
      },
      body: JSON.stringify({
        username: username.value,
        password: password.value
      })
    })
    if (!response.ok)
      return alert('Sikertelen bejelentkezés')
    const result = await response.json()
    sessionStorage.setItem('token', result.token)
    LoggedIn = true
    GetMyGeckos()
  }
  function Logout(){
    LoggedIn = false
    GetGeckos()
  }
  async function CreateGecko() {
    const response = await fetch('http://127.1.1.1:3000/gecko', {
      method: "POST",
      headers: {
        'Content-Type': 'Application/JSON'
      },
      body: JSON.stringify({
        name: geckoName.value,
        length: legth.value
      })
    })
    if (!response.ok)
      return alert('Sikertelen bejelentkezés')
    GetMyGeckos()
  }
  async function GetGeckos() {
    const response = await fetch('http://127.1.1.1:3000/geckos')
    if (!response.ok)
      return alert('Sikertelen betöltés')
    const result = await response.json()
    setGeckos(result)
  }
  async function GetMyGeckos() {
    const response = await fetch('http://127.1.1.1:3000/mygeckos',
      {
        headers: {
          'authorization': sessionStorage.getItem('token')
        }
      }
    )
    if (!response.ok)
      return alert('Sikertelen betöltés')
    const result = await response.json()
    setGeckos(result)
  }
  async function DeleteGecko() {
    const response = await fetch('http://127.1.1.1:3000/geckos',
      {
        headers: {
          'authorization': sessionStorage.getItem('token')
        }
      }
    )
    if (!response.ok)
      return alert('Sikertelen törlés')
    GetMyGeckos()
  }


  return (
    <>
      <header>
        <h1>Gekkók</h1>
      </header>
      <main>
        <section>
          <h2>Lista</h2>
          <ul>
            {geckos.map(gecko => (
              <li key={gecko.id}>{gecko.name}{
                loggedIn ? <button onClick={() => DeleteGecko(gecko.id)}>Törlés</button> : ""
              }</li>
            ))}
          </ul>
        </section>
        <section>
          {
            loggedIn ? <button onClick={Logout}>Kijelentkezés</button> :
              <>
                <h2>Bejelentkezés</h2>
                <label htmlFor="username">Felhasználónév: </label>
                <input type="text" name="username" id="username" />
                <br />
                <label htmlFor="password">Jelszó: </label>
                <input type="password" name="password" id="password" />
                <br />
                <button onClick={Login}>Bejelentkezés</button>
              </>
          }
        </section>
        <section>
          {
            loggedIn ? <>
              <h2>Létrehozás</h2>
              <label htmlFor="geckoName">Név: </label>
              <input type="text" name="geckoName" id="geckoName" />
              <br />
              <label htmlFor="length">Hossz: </label>
              <input type="text" name="length" id="length" />
              <br />
              <button onClick={CreateGecko}>Létrehozás</button>
            </> : ""
          }

        </section>
      </main>
      <footer>Név - osztály | gyakorlati próba vizsga | 2026.04.20.</footer>
    </>
  )
}

export default App
