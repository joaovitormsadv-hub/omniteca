---
titulo: "O alarme que quase interrompeu o pouso na Lua"
linhaFina: "A poucos minutos do solo lunar, o computador da Apollo 11 começou a apitar um código que ninguém tinha visto em voo. Por que a missão seguiu?"
categoria: ciencia
data: 2026-12-27
foto:
  arquivo: "Aldrin_Apollo_11_(narrow).jpg"
  descricao: "Buzz Aldrin na superfície da Lua, ao lado do módulo lunar Eagle, em 20 de julho de 1969"
  credito: "Neil Armstrong / NASA"
  licenca: "Domínio público"
fontes:
  - nome: "Wikipédia: Apollo Guidance Computer (em inglês)"
    url: "https://en.wikipedia.org/wiki/Apollo_Guidance_Computer"
  - nome: "NASA: imagem da missão Apollo 11"
    url: "https://science.nasa.gov/resource/apollo-11-mission-image-astronaut-edwin-aldrin/"
---

Em 20 de julho de 1969, o módulo lunar *Eagle* descia em direção à Lua com Neil Armstrong e Buzz Aldrin a bordo. Faltavam poucos minutos para o pouso quando uma luz amarela acendeu no painel e o computador mostrou um número: 1202. Logo depois, apareceria também o 1201. A voz de Armstrong pelo rádio pedia uma coisa simples: o que é isso?

## O que o computador estava tentando dizer?

O computador de bordo das missões Apollo era pequeno para os padrões de hoje: tinha menos memória do que um cartão de banco moderno. Ele dividia o tempo entre várias tarefas, como calcular a trajetória, ler os sensores e atualizar o painel. Os alarmes 1201 e 1202 significavam, em linguagem simples, "tenho mais trabalho do que tempo para fazer".

A causa estava num detalhe: um radar que só seria usado para reencontrar a nave-mãe na volta estava ligado numa posição que mandava ao computador uma enxurrada de dados inúteis. Cada pedido roubava um pedacinho do tempo de processamento. Na hora mais crítica da descida, a conta não fechou.

## Por que a missão não foi abortada?

Aqui entra o projeto do software, feito pelo Laboratório de Instrumentação do MIT, numa equipe em que se destacava a engenheira Margaret Hamilton. O programa tinha sido escrito para, quando sobrecarregado, reiniciar e retomar apenas as tarefas mais importantes, deixando de lado as menos urgentes. O computador não travou: ele escolheu o que importava, que era manter a nave pilotável.

No controle da missão, em Houston, o controlador Steve Bales e o engenheiro Jack Garman, que tinha estudado esses códigos nos treinamentos, sabiam disso. Em segundos, a resposta foi "go": podem continuar. Armstrong assumiu o controle manual na reta final, desviou de uma área cheia de pedras e pousou o *Eagle* com pouco combustível de sobra.

## O que esse susto ensinou?

O episódio virou um exemplo clássico em engenharia de software: um sistema bem projetado não é o que nunca falha, mas o que falha de um jeito previsível e seguro. Uma parte da história também é humana. Os códigos só não viraram pânico porque alguém, meses antes, tinha se dado ao trabalho de entender o que cada um queria dizer.
