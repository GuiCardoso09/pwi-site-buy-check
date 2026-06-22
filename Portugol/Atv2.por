programa
{
    // Projeto: Buy Check
    // Integrantes do grupo:
    // Guilherme Cardoso
    // (adicione os demais integrantes)

    funcao inicio()
    {
        real subtotal, frete, total
        cadeia cupom

        escreva("=== CALCULO DA COMPRA ===\n")

        escreva("Valor dos produtos: ")
        leia(subtotal)

        escreva("Valor do frete: ")
        leia(frete)

        total = subtotal + frete

        escreva("Digite o cupom (DESCONTO10 ou NENHUM): ")
        leia(cupom)

        se (cupom == "DESCONTO10")
        {
            total = total - 10
        }

        escreva("\n===== RELATORIO DA COMPRA =====\n")
        escreva("Subtotal: R$ ", subtotal, "\n")
        escreva("Frete: R$ ", frete, "\n")
        escreva("Valor Final: R$ ", total)
    }
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 783; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */