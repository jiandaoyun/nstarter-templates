//#module mongodb
import { mongodbComponent } from '../src/components';

before(async () => {
    await mongodbComponent.init();
});

after(async () => {
    await mongodbComponent.shutdown();
});
//#endmodule mongodb
