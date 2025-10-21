import React from 'react';
import './App.css'
import Form from './components/Forms/Index';
import Label  from './components/Label/Index'; 
import Input from './components/Input/Index';
import Button from './components/Button/Index';
import Select from './components/Select/Index';

 /*export default function App() {
  return <h1 style={{ color: 'red' }}>O React está funcionando 🎉</h1>
}*/
export default function App(){
  return (
    <>
    
  <Form> 
    <h1> Cadastro de Filme </h1>
              <div className='formCad'> 
                <Label htmlFor="Film" text="Filme:"/>
                <Input type='text' id="Film" name="nome" />
              </div> 

              <div className='formCad'> 
                <Label htmlFor="diretor" text="Diretor:"/>
                <Input type='text' id="diretor" name="diretor" />
              </div> 

              <div className='formCad'>
                <Label htmlFor="ano" text="Ano:"/>
                <Input type='number' id="ano" name="ano" />
              </div>

              <div className='formCad'>
                  <Label htmlFor="estilo" text="Estilo:"/>
                  <Select id="estilo" name="estilo">
                      <option value="">Selecione...</option>
                      <option value="Acao">Ação</option>
                      <option value="Comedia">Comédia</option>
                      <option value="Drama">Drama</option>
                      <option value="Romance">Romance</option>
                      <option value="Aventura">Aventura</option>
                      <option value="Terror">Terror</option>
                  </Select>
              </div>
            <div className='formCad'>
                  <Label text="Avaliação:" />
                  <Input type="radio" name="Avaliação">
                <label>
                  <input type="radio" name="Avaliação" value="1" /> ⭐
                </label>
                <label>
                  <input type="radio" name="Avaliação" value="2" /> ⭐⭐
                </label>
                <label>
                  <input type="radio" name="Avaliação" value="3" /> ⭐⭐⭐
                </label>
                <label>
                  <input type="radio" name="Avaliação" value="4" /> ⭐⭐⭐⭐
                </label>
                <label>
                  <input type="radio" name="Avaliação" value="5" /> ⭐⭐⭐⭐⭐
                </label>
                  </Input>
              </div>
              <div className='review'>
                <Label htmlFor="review" text="Review:"/>
                <textarea id="review" name="review" className="review" placeholder="Descreva sua avaliação..." />
              </div>
              {/*<div className='review'>
                  <Label htmlFor="review" text="Review:"/>
                  <Input type='textarea' id="review" name="review" />
              </div>*/}
              <div className='button'>
                 <Button type='Submit' onClick={() => alert('Filme Cadastrado')} text='Cadastrar Filme '/> 
              </div>
  </Form>
     
    </>
  )
}
    /*<label htmlFor="film">Filme:</label>
     <input type='text' id='forms' name='Filme'/>  
      <br/>
      <label htmlFor='diretor'> Diretor: </label>
      <input type='text' id='forms' name='diretor'/>
      <br/>
      <label htmlFor='ano'>Ano: </label>
      <input type='number' id='forms' name='ano'/>
      <br/>
      <label htmlFor='estilo'>Estilo</label>
     <select>
        <option value="">Selecione...</option>
        <option value="acao">Ação</option>
        <option value="comedia">Comédia</option>
        <option value="drama">Drama</option>
        <option value="romance">Romance</option>
        <option value="Aventura">Aventura</option>
        <option value="terror">Terror</option>
      </select>
      <br/>
      <label htmlFor='nota'> Avaliação:</label>
        <label>
    <input type="radio" name="Avaliação" value="1"/>
    ⭐
     <input type="radio" name="Avaliação" value="2"/>
    ⭐⭐
    <input type="radio" name="Avaliação" value="3"/>
    ⭐⭐⭐
    <input type="radio" name="Avaliação" value="4"/>
    ⭐⭐⭐⭐
    <input type="radio" name="Avaliação" value="5"/>
    ⭐⭐⭐⭐⭐
  </label>
  <br/>
  <label htmlFor='review'> Review:</label>
  <input type='textarea'   id='forms'  name='review'   rows="10" cols="80" placeholder='Escreva aqui a Review...'/>
  <br/> 
    <br/> 
     <button type='submit' onClick={() => alert('Filme Cadastrado')}>Cadastrar</button>*/
 /*export default function App() {
  return(
    <>
    <div className='form-film'>
    <h1>Cadastro de Filmes </h1>
    <Form/>
     </div>
    </>
  )
}
/*export default function App() {
  console.log("App foi carregado ✅");
  return <h1 style={{ color: 'red' }}>Teste React</h1>;
}*/