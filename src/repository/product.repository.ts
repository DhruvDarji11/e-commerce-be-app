export class ProductRepository {
  //   private repo = AppDataSource.getRepository(Product);

  findAll() {
    return "FETCH ALL PRODUCTS";
    // return this.repo.find();
  }

  //   findById(id: number) {
  //     return this.repo.findOne({
  //       where: {
  //         id,
  //       },
  //     });
  //   }

  //   create(data) {
  //     const product = this.repo.create(data);

  //     return this.repo.save(product);
  //   }

  //   update(id: number, data: Partial<Product>) {
  //     return this.repo.update(id, data);
  //   }

  //   delete(id: number) {
  //     return this.repo.delete(id);
  //   }
}
