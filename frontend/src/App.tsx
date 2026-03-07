import './App.css'
import teamdata from './data/CollegeBasketballTeams.json'

// const bandNames = [
//   {
//     name: "Dire Straits", 
//     members: "Mark Knopfler, David Knopfler, John Illsley, Pick Withers", 
//     formed: 1977},
//   {
//     name: 'R.E.M', 
//     members: "Michael Stipe, Peter Buck, Mike Mills, Bill Berry", 
//     formed: 1980},
//   {
//     name: "Collective Soul", 
//     members: "Ed Roland, Dean Roland, David Neal, Ross Childress, Shane Evans", 
//     formed: 1992},
//     {
//       name: "Traffic",
//       members: "Steve Windwood, Jim Capaldi, Chris Wood, Dave Mason",
//       formed: 1967
//     }
// ];

function Welcome(){
  return (
    <>
    <h1>College Basketball Teams</h1>
    <p>Here is a list of all the college basketball teams, their mascots, and their locations.</p>
    </>

  )
}

function Team({school, name, city, state}: {school:string; name: string; city: string; state: string})
{
  return(
    <>
    <h2>{school}</h2>
    <h3>{name}</h3>
    <h3>Location: {city}, {state}</h3>
    <hr/>
    <br />
    </>
  )
}

function TeamList()
{
  return(
    <>
    {
      teamdata.teams.map((singleTeam) => (
        <Team {...singleTeam} />
      ))
    }
    </>
  );
}

function App() {
  return (
    <>
    <Welcome />
    <br />
      <TeamList />
    </>
  )
}

export default App
