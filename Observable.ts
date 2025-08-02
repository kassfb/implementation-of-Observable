class Observable<T> {
    private subs: ((value: T) => void)[] = [];

    subscribe(callback: (value: T) => void): { unsubscribe: () => void } {
        this.subs.push(callback);

        return {
            unsubscribe: () => {
                // Удаляем из списка подписчиков именно ту функцию, которая была передана при подписке.
                this.subs = this.subs.filter(sub => sub !== callback);
            }
        }
    }

    emit(value: T): void {
        this.subs.forEach(sub => sub(value));
    }
}

const obs = new Observable<any>();
const sub1 = obs.subscribe(value => console.log('sub1', value));
const sub2 = obs.subscribe(value => console.log('sub2', value));

obs.emit('Hi!');    // Выведет в консоль sub1 Hi! и sub2 Hi!
sub1.unsubscribe();
obs.emit(777);      // Выведет в консоль sub2 777
sub2.unsubscribe();
obs.emit('You shouldnt see this');
