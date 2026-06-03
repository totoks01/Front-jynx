import usersRepository from "../repository/users.repository.js";

import bcrypt from "bcrypt";

const usersController = {

    async get() {
        return usersRepository.get();
    },

    async post(request, reply) {

        const { first_name, last_name, age, email, password, cpf } = request.body;
        let soultround = 10;
        let hash = await bcrypt.hash(hash, soultround)
        return usersRepository.post(first_name, last_name, age, email, hash, cpf);

    },

    async put(request, reply) {
        const { id } = request.params;
        const { first_name, last_name, age, email, password, cpf } = request.body;
        let soultround = 10;
        let hash = await bcrypt.hash(hash, soultround)
        return usersRepository.put(first_name, last_name, age, email, cpf, id);
    },

    async delete(request, reply) {
        const { id } = request.params;
        return usersRepository.delete(id);
    }

}

export default usersController;