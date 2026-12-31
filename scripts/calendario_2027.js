function calendar2027(){

    let mes = (calendario).value;
    let ano = (anoCalendario).value;

    if (ano == "2026"){
        document.getElementById("container1").innerHTML =

    `<div id="container1" class="container1">

            <div class="container2">

                <div class="cifraliturgia"; id="cifraliturgia">
                    <h1>cifraliturgia</h1>
                <div class="anoemes">
                    <h2><span>2026</span>

                    <select onchange="calendar2027()" name="anoCalendario" id="anoCalendario">
                        <option value=""></option>
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>     
                    </select> 
                    
                    <span>Dezembro</span>
                        <select onchange="calendar()" name="calendario" id="calendario">
                            <option value=""></option>
                            <option value="fevereiro">Fevereiro</option>
                            <option value="marco">Março</option>
                            <option value="abril">Abril</option>
                            <option value="maio">Maio</option>
                            <option value="novembro">Novembro</option>
                            <option value="dezembro">Dezembro</option>
                        </select> 
                    </h2>
                
                    
                </div>
            

                <div class="container3">

                    <div class="diasmes">
                        <table class="table">
                            <thead>                
                    
                                <tr> <!--Linha dos dias da semana do calendário-->
                                    <th>DOM</th>
                                    <th>SEG</th>
                                    <th>TER</th>
                                    <th>QUA</th>
                                    <th>QUI</th>
                                    <th>SEX</th>
                                    <th>SAB</th>
                                </tr>
                            </thead>

                            <tbody>

                                <tr>
                                    <td><a class="dia-ativo" href="repertorios/1_dom_advento_b/1_dom_advento_b_entrada.html" title="1º Domingo do Advento - Ano B">29</a></td>
                                    <td><a class="proxmes" href="#">30</a></td>
                                    <td><a class="dia" href="#">1</a></td>
                                    <td><a class="dia" href="#">2</a></td>
                                    <td><a class="dia" href="#">3</a></td>
                                    <td><a class="dia" href="#">4</a></td>
                                    <td><a class="dia" href="#">5</a></td>
                                </tr>
                                <tr>
                                    <td><a class="dia-ativo" href="repertorios/2_dom_advento_b/2_dom_advento_b_entrada.html" title="2º Domingo do Advento - Ano B">6</a></td>
                                    <td><a class="dia" href="#">7</a></td>
                                    <td><a class="dia" href="#">8</a></td>
                                    <td><a class="dia" href="#">9</a></td>
                                    <td><a class="dia" href="#">10</a></td>
                                    <td><a class="dia" href="#">11</a></td>
                                    <td><a class="dia" href="#">12</a></td>
                                </tr>
                                <tr>
                                    <td><a class="dia-ativo" href="repertorios/3_dom_advento_b/3_dom_advento_b_entrada.html" title="3º Domingo do Advento - Ano B">13</a></td>
                                    <td><a class="dia" href="#">14</a></td>
                                    <td><a class="dia" href="#">15</a></td>
                                    <td><a class="dia" href="#">16</a></td>
                                    <td><a class="dia" href="#">17</a></td>
                                    <td><a class="dia" href="#">18</a></td>
                                    <td><a class="dia" href="#">19</a></td>
                                </tr>
                                <tr>
                                    <td><a class="dia-ativo" href="repertorios/4_dom_advento_b/4_dom_advento_b_entrada.html" title="4º Domingo do Advento - Ano B">20</a></td>
                                    <td><a class="dia" href="#">21</a></td>
                                    <td><a class="dia" href="#">22</a></td>
                                    <td><a class="dia" href="#">23</a></td>
                                    <td><a class="dia-ativo" href="repertorios/natal_do_senhor(24)/natal_do_senhor(24)_b_entrada.html" title="Natal do Senhor (véspera)">24</a></td>
                                    <td><a class="dia-ativo" href="repertorios/natal_do_senhor(25)/natal_do_senhor(25)_b_entrada.html" title="Natal do Senhor (dia)">25</a></td>
                                    <td><a class="dia" href="#">26</a></td>
                                </tr>
                                <tr>
                                    <td><a class="dia-ativo" href="repertorios/sagrada_familia/sagrada_familia_b_entrada.html" title="Festa da Sagrada Família">27</a></td>
                                    <td><a class="dia" href="#">28</a></td>
                                    <td><a class="dia" href="#">29</a></td>
                                    <td><a class="dia" href="#">30</a></td>
                                    <td><a class="dia" href="#">31</a></td>
                                    <td><a class="dia-ativo" href="repertorios/maria_mae_de_deus/maria_mae_de_deus_b_entrada.html" title="Santa Maria, Mãe de Deus">1</a></td>
                                    <td><a class="proxmes" href="#">2</a></td>
                                </tr>
                
                            </tbody>

                        </table>
                    </div><!--Fecha div diasmes-->
                </div><!--Fecha container3-->
                
                <footer>
                    <div class="footer">
                        <p>
                            Cifra Liturgia - 2026
                            <br>
                            alvarohelton@gmail.com
                        </p>
                    </div>
                </footer>                           
            </div><!--Fecha container2-->
        </div> <!--Fecha container1-->
        `
    }

    else if(mes == "janeiro" || ano == "2027"){
        document.getElementById("container1").innerHTML =  


        `<div id="container1" class="container1">

        <div class="container2">

            <div class="cifraliturgia"; id="cifraliturgia">
                <h1>cifraliturgia</h1>
            <div class="anoemes">

                <h2>
                    
                    <span>2027</span>

                    <select onchange="calendar2027()" name="anoCalendario" id="anoCalendario">
                        <option value=""></option>
                        <option value="2026">2026</option>
                         <option value="2027">2027</option>     
                    </select> 
                    
                    <span>Janeiro</span>

                     <select onchange="calendar2027()" name="calendario" id="calendario">
                        <option value=""></option>
                        <option value="janeiro">Janeiro</option>     
                    </select> 

                </h2>
               
                
            </div>
          

            <div class="container3">

                <div class="diasmes">
                    <table class="table">
                        <thead>                
                
                            <tr> <!--Linha dos dias da semana do calendário-->
                                <th>DOM</th>
                                <th>SEG</th>
                                <th>TER</th>
                                <th>QUA</th>
                                <th>QUI</th>
                                <th>SEX</th>
                                <th>SAB</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td><a class="proxmes" href="#">27</a></td>
                                <td><a class="proxmes" href="#">28</a></td>
                                <td><a class="proxmes" href="#">29</a></td>
                                <td><a class="proxmes" href="#">30</a></td>
                                <td><a class="proxmes" href="#">31</a></td>
                                <td><a class="dia-ativo" href="repertorios/maria_mae_de_deus/maria_mae_de_deus_b_entrada.html" title="Santa Maria, Mãe de Deus">1</a></td>
                                <td><a class="dia" href="#">2</a></td>
                            </tr>
                             <tr>
                                <td><a class="dia-ativo" href="repertorios/epifania_do_senhor/epifania_do_senhor_b_entrada.html" title="Epifania do Senhor">3</a></td>
                                <td><a class="dia" href="#">4</a></td>
                                <td><a class="dia" href="#">5</a></td>
                                <td><a class="dia" href="#">6</a></td>
                                <td><a class="dia" href="#">7</a></td>
                                <td><a class="dia" href="#">8</a></td>
                                <td><a class="dia" href="#">9</a></td>
                            </tr>
                             <tr>
                                <td><a class="dia" href="#">10</a></td>
                                <td><a class="dia" href="#">1</a></td>
                                <td><a class="dia" href="#">12</a></td>
                                <td><a class="dia" href="#">13</a></td>
                                <td><a class="dia" href="#">14</a></td>
                                <td><a class="dia" href="#">15</a></td>
                                <td><a class="dia" href="#">16</a></td>
                            </tr>
                             <tr>
                                <td><a class="dia" href="#">17</a></td>
                                <td><a class="dia" href="#">18</a></td>
                                <td><a class="dia" href="#">19</a></td>
                                <td><a class="dia" href="#">20</a></td>
                                <td><a class="dia" href="#">21</a></td>
                                <td><a class="dia" href="#">22</a></td>
                                <td><a class="dia" href="#">23</a></td>
                            </tr>
                            <tr>
                                <td><a class="dia" href="#">24</a></td>
                                <td><a class="dia" href="#">25</a></td>
                                <td><a class="dia" href="#">26</a></td>
                                <td><a class="dia" href="#">27</a></td>
                                <td><a class="dia" href="#">28</a></td>
                                <td><a class="dia" href="#">29</a></td>
                                <td><a class="dia" href="#">30</a></td>
                            </tr>
                             <tr>
                                <td><a class="dia" href="#">31</a></td>
                                <td><a class="proxmes" href="#">1</a></td>
                                <td><a class="proxmes" href="#">2</a></td>
                                <td><a class="proxmes" href="#">3</a></td>
                                <td><a class="proxmes" href="#">4</a></td>
                                <td><a class="proxmes" href="#">5</a></td>
                                <td><a class="proxmes" href="#">6</a></td>
                            </tr>
             
                        </tbody>

                    </table>
                </div><!--Fecha div diasmes-->
            </div><!--Fecha container3-->
            
            <footer>
                <div class="footer">
                    <p>
                        Cifra Liturgia - 2026
                        <br>
                        alvarohelton@gmail.com
                    </p>
                </div>
            </footer>                           
        </div><!--Fecha container2-->
    </div> <!--Fecha container1-->
     `   
    }  

   
    
}