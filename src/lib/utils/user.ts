export const validateDate = (input: string) => {
    const dateRegex = /^\d{2} \/ \d{2} \/ \d{4}$/;
    let error = '';

    if (!dateRegex.test(input)) {
        error = 'Please enter a valid date in the format MM / DD / YYYY.';
        return error;
    }

    const [month, day, year] = input.split(' / ').map(Number);

    if (month < 1 || month > 12) {
        error = 'Invalid month. Please enter a correct date.';
    } else if (day < 1 || day > 31) {
        error = 'Invalid day. Please enter a correct date.';
    } else if (year < 500 || year > new Date().getFullYear()) {
        error = 'Invalid year. Please enter a correct date.';
    } else {
        const daysInMonth = new Date(year, month, 0).getDate();
        if (day > daysInMonth) {
            error = 'Invalid day for the given month. Please enter a correct date.';
        }
    }

    return error;
};

export const handleDobInputChange = (e: any, setFormState: (prev: any) => any) => {
    let input = e.target.value.replace(/\D/g, '');

    if (input.length > 2 && input.length <= 4) {
        input = input.slice(0, 2) + ' / ' + input.slice(2);
    } else if (input.length > 4) {
        input = input.slice(0, 2) + ' / ' + input.slice(2, 4) + ' / ' + input.slice(4, 8);
    }

    let error = validateDate(input);

    setFormState((prev: any) => {
        return {
            ...prev,
            dateOfBirth: {
                ...prev.dateOfBirth,
                value: input,
                error,
                errorMessage: error
            }
        };
    });
};