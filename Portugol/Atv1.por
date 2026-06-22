programa
{
    // Projeto: Buy Check
    // Integrantes do grupo:
    // Guilherme Cardoso
    // (adicione os demais integrantes)

    funcao inicio()
    {
        cadeia nome, telefone, endereco, email
        cadeia notificacoes

        escreva("=== CADASTRO DE CLIENTE ===\n")

        escreva("Nome completo: ")
        leia(nome)

        escreva("Telefone: ")
        leia(telefone)

        escreva("Endereco: ")
        leia(endereco)

        escreva("Email: ")
        leia(email)

        escreva("Deseja receber notificacoes (Sim ou Nao): ")
        leia(notificacoes)

        escreva("\n===== DADOS CADASTRADOS =====\n")
        escreva("Nome: ", nome, "\n")
        escreva("Telefone: ", telefone, "\n")
        escreva("Endereco: ", endereco, "\n")
        escreva("Email: ", email, "\n")
        escreva("Notificacoes: ", notificacoes)
    }
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 863; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */