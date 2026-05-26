import assert from 'node:assert'
import { validarResultadosDosTestes } from '../src/test-report.js'

describe('Validação dos Resultados de Teste', () => {
    describe('Validações negativas', () => {
        it('75% deve retornar o Status de Perigo', () => {
            // Arrange
            const resultadosDosTestes = ['pass', 'fail', 'pass', 'pass']
            const resultadoEsperado = { totalSucessos: 3, totalFalhas: 1, passRate: 75, status: "Perigo" }

            // Act
            const retorno = validarResultadosDosTestes(resultadosDosTestes)

            // Assert
            assert.deepEqual(resultadoEsperado, retorno)
        })

        it('0% deve retornar o Status de Bah! Senta aqui jovem!', () => {
            // Arrange
            const resultadosDosTestes = ['fail', 'fail']
            const resultadoEsperado = { totalSucessos: 0, totalFalhas: 2, passRate: 0, status: "Bah! Senta aqui jovem!" }

            // Act
            const retorno = validarResultadosDosTestes(resultadosDosTestes)

            // Assert
            assert.deepEqual(resultadoEsperado, retorno)
        })

        it('Lista vazia', () => {
            // Arrange
            const resultadosDosTestes = []
            const resultadoEsperado = { totalSucessos: 0, totalFalhas: 0, passRate: 0, status: "Houve um erro na geração da lista" }

            // Act
            const retorno = validarResultadosDosTestes(resultadosDosTestes)

            // Assert
            assert.deepEqual(resultadoEsperado, retorno)
        })
    })

    describe('Validações positivas', () => {
        it('90% deve retornar o Status de Aceitável', () => {
            // Arrange
            const resultadosDosTestes = ['pass', 'fail', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass']
            const resultadoEsperado = { totalSucessos: 9, totalFalhas: 1, passRate: 90, status: "Aceitável" }

            // Act
            const retorno = validarResultadosDosTestes(resultadosDosTestes)

            // Assert
            assert.deepEqual(resultadoEsperado, retorno)
        })

        it('100% deve retornar o Status de Carlos Approved!', () => {
            // Arrange
            const resultadosDosTestes = ['pass', 'pass']
            const resultadoEsperado = { totalSucessos: 2, totalFalhas: 0, passRate: 100, status: "Carlos Approved!" }

            // Act
            const retorno = validarResultadosDosTestes(resultadosDosTestes)

            // Assert
            assert.deepEqual(resultadoEsperado, retorno)
        })
    })
})