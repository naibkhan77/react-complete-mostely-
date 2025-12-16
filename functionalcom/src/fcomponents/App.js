import React from 'react'
import Header from './Header'
import Body from './Body'
// import Footer from './Footer'
// import Counter from './Counter'
// import Table from './Table'
// import Card from './Card'
// import MaterialUi from './MaterialUi'
import TabelUi from './TableUi'


const App = () => {
    return(
        <div>
            <Header /> 
            <Body 
                id={1}
                title={"Try n Save"}
                desc={"This is a very simple app"}
            /> 
            {/* <Footer />  */}

            {/* <Counter />  */}
            
            {/* <Table /> */}

            {/* <Card /> */}

            {/* <MaterialUi />  */}

            <TabelUi /> 


            

        </div>
    )
}
export default App; 