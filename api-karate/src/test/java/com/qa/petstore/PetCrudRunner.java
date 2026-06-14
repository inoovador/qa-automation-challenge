package com.qa.petstore;

import com.intuit.karate.junit5.Karate;

class PetCrudRunner {

    @Karate.Test
    Karate testPetCrud() {
        return Karate.run("application/pet-crud").relativeTo(getClass());
    }
}
