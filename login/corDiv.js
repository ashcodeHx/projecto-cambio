var cor1 = window.document.getElementById("cor1")
var cor2 = window.document.getElementById("cor2")
var cor3 = window.document.getElementById("cor3")
var cor4 = window.document.getElementById("cor4")
var cor5 = window.document.getElementById("cor5")
var cor6 = window.document.getElementById("cor6")
var res = window.document.getElementById("res")
var data = new Date
var hAtual = data.toLocaleTimeString()
var anoAtual = data.toDateString()

cor1.addEventListener("click", clicar1)
cor1.addEventListener("mouseenter", entrar1)
cor1.addEventListener("mouseout", sair1)

function clicar1 ()
{
    
    cor1.style.background = "red"

    var pPrincipal1 = "Moçambique"
    var pEstrangeiro1 = "Africa do Sul"
    var meticalCompra1 = 3.669
    var meticalVenda1 = 3.695
    var rand = 1

    res.innerHTML = `<h1>País escolhido: <strong>Africa do Sul</strong> \uD83C\uDDFF\uD83C\uDDE6 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal1 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFF\uD83C\uDDE6 ${ pEstrangeiro1 }</strong>, simbolo monetario: <strong>ZAR</strong></p>`
    res.innerHTML += "<strong>Compra de Rand, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ meticalCompra1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda de Rand, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ meticalVenda1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender rands</strong> clique no botão abaixo</p>`

    const cambio1 = document.getElementById("res")
    const botao1 = document.createElement("button")

    botao1.textContent = "Compra & Venda"
    botao1.addEventListener("click", clicou1)

    function clicou1 ()
    {
      // window.alert("Para a compra e venda de RANDS, insira os seus dados pessoais")
       
       var compraVenda1 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda1 == 1)
       {
          var compra1 = Number(window.prompt("Quantos RANDS queres comprar?"))
          var valorCompra1 = compra1 * meticalCompra1
          
          window.confirm(`${ compra1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) } lhe custara ${ valorCompra1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar1 = Number(window.prompt("Digite o valor que vais pagar com ele os RANDS: "))

          var saldoRestante1 = valorApagar1 - valorCompra1

          if (valorApagar1 < valorCompra1)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var rand = 1
             var vendaMetical1 = 3.695
             var compraMetical1 = 3.669 

             res.innerHTML = `<h1>País escolhido: <strong>Africa do Sul</strong> \uD83C\uDDFF\uD83C\uDDE6 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal1 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFF\uD83C\uDDE6 ${ pEstrangeiro1 }</strong>, simbolo monetario: <strong>ZAR</strong></p>`
             res.innerHTML += `<strong>Compra de Rand, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ compraMetical1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto1.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `RANDS a comprar:<strong> ${ compra1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ valorApagar1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
              
          } else if (valorApagar1 > valorCompra1)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var rand = 1
             var vendaMetical1 = 3.695
             var compraMetical1 = 3.669   
             
             res.innerHTML = `<h1>País escolhido: <strong>Africa do Sul</strong> \uD83C\uDDFF\uD83C\uDDE6 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal1 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFF\uD83C\uDDE6 ${ pEstrangeiro1 }</strong>, simbolo monetario: <strong>ZAR</strong></p>`
             res.innerHTML += "<strong>Compra de Rand, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ compraMetical1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto1.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             
             res.innerHTML += `RANDS a comprar: <strong> ${ compra1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`                 
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda1 == 2)
       {
          var venda1 = Number(window.prompt("Quantos RANDS queres vender?"))
          var vendaMetical1 = 3.695
          var rand = 1
          var meticalAdquirido1 = venda1 * vendaMetical1
          
          window.confirm(`Vendendo ${ venda1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) } teras ${ meticalAdquirido1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }, e adquiriste: ${ meticalAdquirido1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>Africa do Sul</strong> \uD83C\uDDFF\uD83C\uDDE6 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal1 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFF\uD83C\uDDE6 ${ pEstrangeiro1 }</strong>, simbolo monetario: <strong>ZAR</strong></p>`
          res.innerHTML += "<strong>Venda de Rand, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ vendaMetical1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto1.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             
          res.innerHTML += `RANDS vendidos:<strong> ${ venda1.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda1 != 1 && compraVenda1 != 2)
       { 
          var rand = 1
          var vendaMetical1 = 3.695
          var compraMetical1 = 3.669

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

          res.innerHTML = `<h1>País escolhido: <strong>Africa do Sul</strong> \uD83C\uDDFF\uD83C\uDDE6 </h1>`       
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal1 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFF\uD83C\uDDE6 ${ pEstrangeiro1}</strong>, simbolo monetario: <strong>ZAR</strong></p>`
          res.innerHTML += "<strong>Venda de Rand, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ vendaMetical1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra de Rand, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ rand.toLocaleString('pt-BR', { style: 'currency', currency: 'ZAR' }) }</strong> ====> <strong>${ compraMetical1.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          //res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          //res.innerHTML += `<p><strong>${ nomeCompleto1.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"   
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }   

    cambio1.appendChild(botao1)
   
    
}

function entrar1(){
    cor1.style.background = "yellow"
}

function sair1(){
   cor1.style.background = ""
}

cor2.addEventListener("click", clicar2)
cor2.addEventListener("mouseenter", entrar2)
cor2.addEventListener("mouseout", sair2)

function clicar2(){
    cor2.style.background = "red"
    
    var pPrincipal2 = "Moçambique"
    var pEstrangeiro2 = "Angola"
    var meticalCompra2 = 0.06930
    var meticalVenda2 = 0.06982
    var kwanza = 1
    
    res.innerHTML = `<h1>País escolhido: <strong>Angola</strong> \uD83C\uDDE6\uD83C\uDDF4 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal2 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE6\uD83C\uDDF4 ${ pEstrangeiro2 }</strong>, simbolo monetario: <strong>AOA</strong></p>`
    res.innerHTML += "<strong>Compra de Kwanza, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ meticalCompra2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda de Kwanza, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ meticalVenda2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender kwanzas</strong> clique no botão abaixo</p>`
      
    const cambio2 = document.getElementById("res")
    const botao2 = document.createElement("button")

    botao2.textContent = "Compra & Venda"
    botao2.addEventListener("click", clicou2)

    function clicou2 ()
    {

       // window.alert("Para a compra e venda de KWANZAS, insira os teus dados pessoais")
       // var nomeCompleto2 = window.prompt("Digite o teu nome completo: ")
       var compraVenda2 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda2 == 1)
       {
          var compra2 = Number(window.prompt("Quantos KWANZAS queres comprar?"))
          var valorCompra2 = compra2 * meticalCompra2
          
          window.confirm(`${ compra2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) } lhe custara ${ valorCompra2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar2 = Number(window.prompt("Digite o valor que vais pagar com ele os KWANZAS: "))

          var saldoRestante2 = valorApagar2 - valorCompra2

          if (valorApagar2 < valorCompra2)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var kwanza = 1
             var vendaMetical2 = 0.06982 
             var compraMetical2 = 0.06930

             res.innerHTML = `<h1>País escolhido: <strong>Angola</strong> \uD83C\uDDE6\uD83C\uDDF4 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal2 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE6\uD83C\uDDF4 ${ pEstrangeiro2 }</strong>, simbolo monetario: <strong>AOA</strong></p>`
             res.innerHTML += `<strong>Compra de Kwanza, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ compraMetical2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto2.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `KWANZAS a comprar:<strong> ${ compra2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`                 
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ valorApagar2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
          } else if (valorApagar2 > valorCompra2)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var kwanza = 1
             var vendaMetical2 = 0.06982
             var compraMetical2 = 0.6930   
             
             res.innerHTML = `<h1>País escolhido: <strong>Angola</strong> \uD83C\uDDE6\uD83C\uDDF4 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal2 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE6\uD83C\uDDF4 ${ pEstrangeiro2 }</strong>, simbolo monetario: <strong>AOA</strong></p>`
             res.innerHTML += "<strong>Compra de Kwanza, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${compraMetical2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto2.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `KWANZAS a comprar: <strong> ${ compra2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda2 == 2)
       {
          var venda2 = Number(window.prompt("Quantos KWANZAS queres vender?"))
          var vendaMetical2 = 0.06982
          var kwanza = 1
          var meticalAdquirido2 = venda2 * vendaMetical2
          
          window.confirm(`Vendendo ${ venda2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) } teras ${ meticalAdquirido2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }, e adquiriste: ${ meticalAdquirido2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>Angola</strong> \uD83C\uDDE6\uD83C\uDDF4 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal2 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE6\uD83C\uDDF4 ${ pEstrangeiro2 }</strong>, simbolo monetario: <strong>AOA</strong></p>`
          res.innerHTML += "<strong>Venda de Kwanza, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ vendaMetical2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto2.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += `KWANZAS vendidos:<strong> ${ venda2.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda2 != 1 && compraVenda2 != 2)
       { 
          var kwanza = 1
          var vendaMetical2 = 0.06982
          var compraMetical2 = 0.06930

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")
       
          res.innerHTML = `<h1>País escolhido: <strong>Angola</strong> \uD83C\uDDE6\uD83C\uDDF4 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal2 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE6\uD83C\uDDF4 ${ pEstrangeiro2}</strong>, simbolo monetario: <strong>AOA</strong></p>`
          res.innerHTML += "<strong>Venda de Kwanza, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ vendaMetical2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra de Kwanza, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ kwanza.toLocaleString('pt-BR', { style: 'currency', currency: 'AOA' }) }</strong> ====> <strong>${ compraMetical2.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto2.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }
 
    cambio2.appendChild(botao2)
}

function entrar2(){
    cor2.style.background = "yellow"
}

function sair2(){
    cor2.style.background = ""
}

cor3.addEventListener("click", clicar3)
cor3.addEventListener("mouseenter", entrar3)
cor3.addEventListener("mouseout", sair3)

function clicar3(){
    cor3.style.background = "red"
    
    var pPrincipal3 = "Moçambique"
    var pEstrangeiro3 = "EUA"
    var meticalCompra3 = 63.74420
    var meticalVenda3 = 63.58
    var dolar = 1

    res.innerHTML = `<h1>País escolhido: <strong>EUA</strong> \uD83C\uDDFA\uD83C\uDDF8 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal3 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFA\uD83C\uDDF8 ${ pEstrangeiro3 }</strong>, simbolo monetario: <strong>USD</strong></p>`
    res.innerHTML += "<strong>Compra de Dolar, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ meticalCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda de Dolar, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ meticalVenda3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender Dolares</strong> clique no botão abaixo</p>`
      
    const cambio3 = document.getElementById("res")
    const botao3 = document.createElement("button")

    botao3.textContent = "Compra & Venda"
    botao3.addEventListener("click", clicou3)

    function clicou3 ()
    {
       // window.alert("Para a compra e venda de DOLAR, insira os teus dados pessoais!")
       // var nomeCompleto3 = window.prompt("Digite o teu nome completo: ")
       var compraVenda3 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda3 == 1)
       {
          var compra3 = Number(window.prompt("Quantos DOLARES queres comprar?"))
          var valorCompra3 = compra3 * meticalCompra3
          
          window.confirm(`${ compra3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) } lhe custara ${ valorCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar3 = Number(window.prompt("Digite o valor que vais pagar com ele os DOLARES: "))

          var saldoRestante3 = valorApagar3 - valorCompra3

          if (valorApagar3 < valorCompra3)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var dolar = 1
             var vendaMetical3 = 63.74420 
             var compraMetical3 = 63.58

             res.innerHTML = `<h1>País escolhido: <strong>EUA</strong> \uD83C\uDDFA\uD83C\uDDF8 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal3 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFA\uD83C\uDDF8 ${ pEstrangeiro3 }</strong>, simbolo monetario: <strong>USD</strong></p>`
             res.innerHTML += `<strong>Compra de Dolar, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ meticalCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto3.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `DOLARES a comprar:<strong> ${ compra3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ valorApagar3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
          } else if (valorApagar3 > valorCompra3)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var dolar = 1
             var vendaMetical3 = 63.58
             var compraMetical3 = 63.74420   
             
             res.innerHTML = `<h1>País escolhido: <strong>EUA</strong> \uD83C\uDDFA\uD83C\uDDF8 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal3 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFA\uD83C\uDDF8 ${ pEstrangeiro3 }</strong>, simbolo monetario: <strong>USD</strong></p>`
             res.innerHTML += "<strong>Compra de Dolar, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${compraMetical3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto3.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `DOLARES a comprar: <strong> ${ compra3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda3 == 2)
       {
          var venda3 = Number(window.prompt("Quantos DOLARES queres vender?"))
          var vendaMetical3 = 63.74420
          var dolar = 1
          var meticalAdquirido3 = venda3 * vendaMetical3
          
          window.confirm(`Vendendo ${ venda3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) } teras ${ meticalAdquirido3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }, e adquiriste: ${ meticalAdquirido3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>EUA</strong> \uD83C\uDDFA\uD83C\uDDF8 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal3 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFA\uD83C\uDDF8 ${ pEstrangeiro3 }</strong>, simbolo monetario: <strong>USD</strong></p>`
          res.innerHTML += "<strong>Venda de Dolar, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ vendaMetical3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto3.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += `DOLARES vendidos:<strong> ${ venda3.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda3 != 1 && compraVenda3 != 2)
       { 
          var dolar = 1
          var vendaMetical3 = 63.58
          var compraMetical3 = 63.74420

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

          res.innerHTML = `<h1>País escolhido: <strong>EUA</strong> \uD83C\uDDFA\uD83C\uDDF8 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal3 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDFA\uD83C\uDDF8 ${ pEstrangeiro3}</strong>, simbolo monetario: <strong>USD</strong></p>`
          res.innerHTML += "<strong>Venda de Dolar, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ vendaMetical3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra de Dolar, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ dolar.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) }</strong> ====> <strong>${ compraMetical3.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto3.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }
 
    cambio3.appendChild(botao3)
}

function entrar3(){
    cor3.style.background = "yellow"
}

function sair3(){
    cor3.style.background = ""
}

cor4.addEventListener("click", clicar4)
cor4.addEventListener("mouseenter", entrar4)
cor4.addEventListener("mouseout", sair4)

function clicar4(){
    cor4.style.background = "red"
    
    var pPrincipal4 = "Moçambique"
    var pEstrangeiro4 = "Brasil"
    var meticalCompra4 = 11.80
    var meticalVenda4 = 11.82
    var real = 1

    res.innerHTML = `<h1>País escolhido: <strong>Brasil</strong> \uD83C\uDDE7\uD83C\uDDF7 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal4 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE7\uD83C\uDDF7 ${ pEstrangeiro4 }</strong>, simbolo monetario: <strong>BRL</strong></p>`
    res.innerHTML += "<strong>Compra de Real, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ meticalCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda de Real, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ meticalVenda4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender Reais</strong> clique no botão abaixo</p>`
      
    const cambio4 = document.getElementById("res")
    const botao4 = document.createElement("button")

    botao4.textContent = "Compra & Venda"
    botao4.addEventListener("click", clicou4)

    function clicou4 ()
    {
       window.alert("Para a compra e venda de REAL, insira os teus dados pessoais!")
       // var nomeCompleto4 = window.prompt("Digite o teu nome completo: ")
       var compraVenda4 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda4 == 1)
       {
          var compra4 = Number(window.prompt("Quantos REAIS queres comprar?"))
          var valorCompra4 = compra4 * meticalCompra4
          
          window.confirm(`${ compra4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) } lhe custara ${ valorCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar4 = Number(window.prompt("Digite o valor que vais pagar com ele os REAIS: "))

          var saldoRestante4 = valorApagar4 - valorCompra4

          if (valorApagar4 < valorCompra4)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var real = 1
             var vendaMetical4 = 11.82 
             var compraMetical4 = 11.80

             res.innerHTML = `<h1>País escolhido: <strong>Brasil</strong> \uD83C\uDDE7\uD83C\uDDF7 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Horario: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal4 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE7\uD83C\uDDF7 ${ pEstrangeiro4 }</strong>, simbolo monetario: <strong>BRL</strong></p>`
             res.innerHTML += `<strong>Compra de REAL, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ meticalCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto4.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `REAIS a comprar:<strong> ${ compra4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual  da conta: <strong>${ valorApagar4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
          } else if (valorApagar4 > valorCompra4)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var real = 1
             var vendaMetical4 = 11.82
             var compraMetical4 = 11.80   
             
             res.innerHTML = `<h1>País escolhido: <strong>Brasil</strong> \uD83C\uDDE7\uD83C\uDDF7 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal4 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE7\uD83C\uDDF7 ${ pEstrangeiro4 }</strong>, simbolo monetario: <strong>BRL</strong></p>`
             res.innerHTML += "<strong>Compra de Real, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${compraMetical4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto4.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `REAIS a comprar: <strong> ${ compra4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda4 == 2)
       {
          var venda4 = Number(window.prompt("Quantos REAIS queres vender?"))
          var vendaMetical4 = 11.82
          var real = 1
          var meticalAdquirido4 = venda4 * vendaMetical4
          
          window.confirm(`Vendendo ${ venda4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) } teras ${ meticalAdquirido4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }, e adquiriste: ${ meticalAdquirido4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>Brasil</strong> \uD83C\uDDE7\uD83C\uDDF7 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal4 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE7\uD83C\uDDF7 ${ pEstrangeiro4 }</strong>, simbolo monetario: <strong>BRL</strong></p>`
          res.innerHTML += "<strong>Venda de Real, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ vendaMetical4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto4.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += `REAIS vendidos:<strong> ${ venda4.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda4 != 1 && compraVenda4 != 2)
       { 
          var real = 1
          var vendaMetical4 = 11.82
          var compraMetical4 = 11.80

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

          res.innerHTML = `<h1>País escolhido: <strong>Brasil</strong> \uD83C\uDDE7\uD83C\uDDF7 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal4 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDE7\uD83C\uDDF7 ${ pEstrangeiro4}</strong>, simbolo monetario: <strong>BRL</strong></p>`
          res.innerHTML += "<strong>Venda de Real, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ vendaMetical4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra de Real, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }</strong> ====> <strong>${ compraMetical4.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto4.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }
 
    cambio4.appendChild(botao4)
}

function entrar4(){
    cor4.style.background = "yellow"
}

function sair4(){
    cor4.style.background = ""
}

cor5.addEventListener("click", clicar5)
cor5.addEventListener("mouseenter", entrar5)
cor5.addEventListener("mouseout", sair5)

function clicar5(){
    cor5.style.background = "red"
    
    var pPrincipal6 = "Moçambique"
    var pEstrangeiro6 = "Portugal"
    var meticalCompra6 = 73.38550
    var meticalVenda6 = 73.64
    var euro = 1

    res.innerHTML = `<h1>País escolhido: <strong>Portugal</strong> \uD83C\uDDF5\uD83C\uDDF9 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal6 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDF5\uD83C\uDDF9 ${ pEstrangeiro6 }</strong>, simbolo monetario: <strong>EUR</strong></p>`
    res.innerHTML += "<strong>Compra do Euro, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ meticalCompra6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda do Euro, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ meticalVenda6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender Euros</strong> clique no botão abaixo</p>`
      
    const cambio6 = document.getElementById("res")
    const botao6 = document.createElement("button")

    botao6.textContent = "Compra & Venda"
    botao6.addEventListener("click", clicou6)

    function clicou6 ()
    {
       // window.alert("Para a compra e venda do EURO, insira os teus sdados pessoais")
       // var nomeCompleto6 = window.prompt("Digite o teu nome completo: ")
       var compraVenda6 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda6 == 1)
       {
          var compra6 = Number(window.prompt("Quantos EUROS queres comprar?"))
          var valorCompra6 = compra6 * meticalCompra6
          
          window.confirm(`${ compra6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) } lhe custara ${ valorCompra6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar6 = Number(window.prompt("Digite o valor que vais pagar com ele os EUROS: "))

          var saldoRestante6 = valorApagar6 - valorCompra6

          if (valorApagar6 < valorCompra6)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var euro = 1
             var vendaMetical6 = 73.64 
             var compraMetical6 = 73.38550

             res.innerHTML = `<h1>País escolhido: <strong>Portugal</strong> \uD83C\uDDF5\uD83C\uDDF9 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal6 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDF5\uD83C\uDDF9 ${ pEstrangeiro6 }</strong>, simbolo monetario: <strong>EUR</strong></p>`
             res.innerHTML += `<strong>Compra do EURO, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ compraMetical6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto6.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `EUROS a comprar:<strong> ${ compra6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual  da conta: <strong>${ valorApagar6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
          } else if (valorApagar6 > valorCompra6)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var euro = 1
             var vendaMetical6 = 73.64
             var compraMetical6 = 73.38550
             
             res.innerHTML = `<h1>País escolhido: <strong>Portugal</strong> \uD83C\uDDF5\uD83C\uDDF9 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal6 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDF5\uD83C\uDDF9 ${ pEstrangeiro6 }</strong>, simbolo monetario: <strong>EUR</strong></p>`
             res.innerHTML += "<strong>Compra do Euro, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${compraMetical6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto6.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `EUROS a comprar: <strong> ${ compra6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda6 == 2)
       {
          var venda6 = Number(window.prompt("Quantos EUROS queres vender?"))
          var vendaMetical6 = 73.64
          var euro = 1
          var meticalAdquirido6 = venda6 * vendaMetical6
          
          window.confirm(`Vendendo ${ venda6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) } teras ${ meticalAdquirido6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }, e adquiriste: ${ meticalAdquirido6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>Portugal</strong> \uD83C\uDDF5\uD83C\uDDF9 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal6 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDF5\uD83C\uDDF9 ${ pEstrangeiro6 }</strong>, simbolo monetario: <strong>EUR</strong></p>`
          res.innerHTML += "<strong>Venda do Euro, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ vendaMetical6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto6.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += `EUROS vendidos:<strong> ${ venda6.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda6 != 1 && compraVenda6 != 2)
       { 
          var euro = 1
          var vendaMetical6 = 73.64
          var compraMetical6 = 73.38550

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

          res.innerHTML = `<h1>País escolhido: <strong>Portugal</strong> \uD83C\uDDF5\uD83C\uDDF9 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal6 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDF5\uD83C\uDDF9 ${ pEstrangeiro6}</strong>, simbolo monetario: <strong>EUR</strong></p>`
          res.innerHTML += "<strong>Venda do Euro, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ vendaMetical6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra do Euro, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ euro.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' }) }</strong> ====> <strong>${ compraMetical6.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto6.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }
 
    cambio6.appendChild(botao6)
}

function entrar5(){
    cor5.style.background = "yellow"
}

function sair5(){
    cor5.style.background = ""
}

cor6.addEventListener("click", clicar6)
cor6.addEventListener("mouseenter", entrar6)
cor6.addEventListener("mouseout", sair6)

function clicar6(){
    cor6.style.background = "red"
    
    var pPrincipal5 = "Moçambique"
    var pEstrangeiro5 = "Reino Unido"
    var meticalCompra5 = 83.49220
    var meticalVenda5 = 84.00
    var real = 1

    res.innerHTML = `<h1>País escolhido: <strong>Reino Unido</strong> \uD83C\uDDEC\uD83C\uDDE7 </h1>`
    res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal5 }</strong>, simbolo monetario: <strong>MZN</strong></p>`
    res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDEC\uD83C\uDDE7 ${ pEstrangeiro5 }</strong>, simbolo monetario: <strong>GBP</strong></p>`
    res.innerHTML += "<strong>Compra da Libra, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ meticalCompra5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
    res.innerHTML += "<strong>Venda da Libra, câmbio comerçial</strong>"
    res.innerHTML += `<p><strong>${ real.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ meticalVenda5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`

    res.innerHTML += `<p>Para <strong>comprar ou vender Libras</strong> clique no botão abaixo</p>`
      
    const cambio5 = document.getElementById("res")
    const botao5 = document.createElement("button")

    botao5.textContent = "Compra & Venda"
    botao5.addEventListener("click", clicou5)

    function clicou5 ()
    {
       // window.alert("Para a compra e venda da LIBRA, insira os teus dados pessoais")
       // var nomeCompleto5 = window.prompt("Digite o teu nome completo: ")
       var compraVenda5 = Number(window.prompt("Digite 1 para comprar e 2 para vender: "))

       if (compraVenda5 == 1)
       {
          var compra5 = Number(window.prompt("Quantas LIBRAS queres comprar?"))
          var valorCompra5 = compra5 * meticalCompra5
          
          window.confirm(`${ compra5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) } lhe custara ${ valorCompra5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          var valorApagar5 = Number(window.prompt("Digite o valor que vais pagar com ele as LIBRAS: "))

          var saldoRestante5 = valorApagar5 - valorCompra5

          if (valorApagar5 < valorCompra5)
          {
             window.alert(`O teu saldo e insuficiente para efectuar a operação, saldo da conta: ${ valorApagar5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo minimo necessário: ${ valorCompra5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")

             var libra = 1
             var vendaMetical5 = 84.00 
             var compraMetical5 = 83.49220

             res.innerHTML = `<h1>País escolhido: <strong>Reino Unido</strong> \uD83C\uDDEC\uD83C\uDDE7 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal5 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDEC\uD83C\uDDE7 ${ pEstrangeiro5 }</strong>, simbolo monetario: <strong>GBP</strong></p>`
             res.innerHTML += `<strong>Compra da LIBRA, câmbio comerçial</strong>`
             res.innerHTML += `<p><strong>${ libra.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ compraMetical5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto5.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `LIBRAS a comprar:<strong> ${ compra5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual  da conta: <strong>${ valorApagar5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#ee6c6cd8"
          } else if (valorApagar5 > valorCompra5)
          {
             window.alert(`Operação efectuada com sucesso, valor pago: ${ valorApagar5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo atual da conta: ${ saldoRestante5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
             
             var libra = 1
             var vendaMetical5 = 84.00
             var compraMetical5 = 83.49220  
             
             res.innerHTML = `<h1>País escolhido: <strong>Reino Unido</strong> \uD83C\uDDEC\uD83C\uDDE7 </h1>`
             res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
             res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
             res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal5 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
             res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDEC\uD83C\uDDE7 ${ pEstrangeiro5 }</strong>, simbolo monetario: <strong>GBP</strong></p>`
             res.innerHTML += "<strong>Compra da Libra, câmbio comerçial</strong>"
             res.innerHTML += `<p><strong>${ libra.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${compraMetical5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
             // res.innerHTML += `<p><strong>${ nomeCompleto5.toLocaleUpperCase() }</strong></p>`
             res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
             res.innerHTML += `LIBRAS a comprar: <strong> ${ compra5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong>`
             res.innerHTML += `<p>Valor minimo necessário: <strong>${ valorCompra5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += `<p>Valor pago: <strong>${ valorApagar5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             
             res.innerHTML += `<p>Saldo atual da conta: <strong>${ saldoRestante5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
             res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
             res.style.background = "#94eb7ad8"
          }
       }
       
       if (compraVenda5 == 2)
       {
          var venda5 = Number(window.prompt("Quantas LIBRAS queres vender?"))
          var vendaMetical5 = 84.00
          var libra = 1
          var meticalAdquirido5 = venda5 * vendaMetical5
          
          window.confirm(`Vendendo ${ venda5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) } teras ${ meticalAdquirido5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          window.confirm(`Operação efectuada com sucesso, acabaste de vender: ${ venda5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }, e adquiriste: ${ meticalAdquirido5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }, saldo da conta: ${ meticalAdquirido5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }`)
          
          res.innerHTML = `<h1>País escolhido: <strong>Reino Unido</strong> \uD83C\uDDEC\uD83C\uDDE7 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada com sucesso \u2705 </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal5 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDEC\uD83C\uDDE7 ${ pEstrangeiro5 }</strong>, simbolo monetario: <strong>GBP</strong></p>`
          res.innerHTML += "<strong>Venda da Libra, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ libra.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ vendaMetical5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto5.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += `LIBRAS vendidas:<strong> ${ venda5.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong>`
          res.innerHTML += `<p>Valor adquirido: <strong>${ meticalAdquirido5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += `Saldo atual da conta: <strong> ${ meticalAdquirido5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong>`
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#94eb7ad8"
       }
         
       if (compraVenda5 != 1 && compraVenda5 != 2)
       { 
          var libra = 1
          var vendaMetical5 = 84.00
          var compraMetical5 = 83.49220

          window.alert("[ERRO] Opção invalida, tente novamente...!")
          window.confirm("Antes de efectuar uma operação confirme atençiosamente os dados, para evitar situações desta natureza...!")
        
          res.innerHTML = `<h1>País escolhido: <strong>Reino Unido</strong> \uD83C\uDDEC\uD83C\uDDE7 </h1>`
          res.innerHTML += `<p>Data:<strong> ${ anoAtual }</strong>, Hora: <strong>${hAtual}</strong></p>`
          res.innerHTML += "<h2>Operação efectuada sem sucesso \u274C </h2>"
          res.innerHTML += `<p><strong>Pais em destaque: \uD83C\uDDF2\uD83C\uDDFF ${ pPrincipal5 }</strong>, simbolo monetario:<strong> MZN</strong></p>`
          res.innerHTML += `<p><strong>Pais estrangeiro: \uD83C\uDDEC\uD83C\uDDE7 ${ pEstrangeiro5}</strong>, simbolo monetario: <strong>GBP</strong></p>`
          res.innerHTML += "<strong>Venda da Libra, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ libra.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ vendaMetical5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          res.innerHTML += "<strong>Compra da Libra, câmbio comerçial</strong>"
          res.innerHTML += `<p><strong>${ libra.toLocaleString('pt-BR', { style: 'currency', currency: 'GBP' }) }</strong> ====> <strong>${ compraMetical5.toLocaleString('pt-BR', { style: 'currency', currency: 'MZN' }) }</strong></p>`
          // res.innerHTML += "<p>DADOS DO CLIENTE</p>"
          // res.innerHTML += `<p><strong>${ nomeCompleto5.toLocaleUpperCase() }</strong></p>`
          res.innerHTML += "<p>DADOS DA OPERAÇÃO</p>"
          res.innerHTML += "Confirme os dados e tente novamente...!"
          res.innerHTML += "<p>OBRIGADO POR USAR OS NOSSOS SERVIÇOS</p>"
          res.style.background = "#ee6c6cd8"
       }
       
    }
 
    cambio5.appendChild(botao5)
}

function entrar6(){
    cor6.style.background = "yellow"
}

function sair6(){
    cor6.style.background = ""
}
