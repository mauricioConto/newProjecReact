
import { useRef } from "react";
import Button from "./components/button";
import Container from "./components/Container";
import Input from "./components/input";
import Form from "./components/Form";

function App() {

  function handleSave(data: unknown){
    const extractedData = data as {name: string; age: string};
    console.log('Saved data:', extractedData);
  }
  

const input = useRef<HTMLInputElement>(null);

  return <main>
    <Form onSave={handleSave}>
      <Input type="text" label="Name" id="name" name="name"/> 
      <Input type="text" label="Age" id="age"/>
      <p>
        <Button>Save</Button>
      </p>
      </Form>
    </main>
}

export default App;
