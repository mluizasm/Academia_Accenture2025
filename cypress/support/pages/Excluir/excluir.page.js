const INPUT_PRIMEIRO_NOME = '#firstName';
const INPUT_SOBRENOME = '#lastName';
const INPUT_EMAIL = '#userEmail';
const INPUT_IDADE = '#age';
const INPUT_SALARIO = '#salary';
const INPUT_DEPARTMENTO = '#department';

Cypress.Commands.add('cenarioExcluirTodosOsCampos', (numeroRegistro = 1) => {
  cy.get(`#delete-record-${numeroRegistro}`)
    .parents('.rt-tr-group')
    .within(() => {
      cy.get('div[role="gridcell"]').then(($cells) => {
        const nome = $cells.eq(0)?.textContent?.trim() || '';
        const sobrenome = $cells.eq(1)?.textContent?.trim() || '';
        const idade = $cells.eq(2)?.textContent?.trim() || '';
        const email = $cells.eq(3)?.textContent?.trim() || '';
        const salario = $cells.eq(4)?.textContent?.trim() || '';
        const departamento = $cells.eq(5)?.textContent?.trim() || '';

        cy.wrap({ nome, sobrenome, email, idade, salario, departamento }).as('dadosExcluidos');
      });
    });
});

Cypress.Commands.add('clicarExcluirRegistro', (numeroRegistro = 1) => {
  cy.get(`#delete-record-${numeroRegistro}`).click({ force: true });
});

Cypress.Commands.add('validarSucessoExcluirNaTabela', () => {
  cy.get('@dadosExcluidos').then((dados) => {
    Object.values(dados).forEach(valor => {
      if (valor) {
        cy.contains('.rt-tr-group', valor, { matchCase: false }).should('not.exist');
      }
    });
    cy.log('Registro excluído com sucesso.');
  });
});
