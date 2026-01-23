
import { useRef } from "react";
import Button from "./components/button";
import Container from "./components/Container";
import Input from "./components/input";
import Form, { FormHandle } from "./components/Form";

function App() {

const customForm = useRef<FormHandle>();

  function handleSave(data: unknown){
    const extractedData = data as {name: string; age: string};
    console.log('Saved data:', extractedData);
    customForm.current?.clear()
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
