"use strict";

/** @type {import('sequelize-cli').Seeder} */

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "User_Roles",
      [
        {
          userId: 1,
          roleId: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {
        ignoreDuplicates: true,
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("User_Roles", {
      userId: [1],
      roleId: [1],
    });
  },
};