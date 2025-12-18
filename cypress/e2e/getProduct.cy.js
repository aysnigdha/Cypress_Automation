describe('Get all product from the list', ()=> {
    it('should show success status code and response body with data', ()=>{
        cy.request({
            method: 'GET',
            url: 'https://automationexercise.com/api/productsList'
        }).then((response) => {
            expect(response.status).to.eq(200);
            cy.log(JSON.stringify(response.body));
            expect(response.body).to.be.an('string');
            expect(response.body.length).to.be.greaterThan(0);
              
        });
    });
});