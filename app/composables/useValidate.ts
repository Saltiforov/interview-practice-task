export function useValidate(todoList: ITodoList) {
    const errorMessage = ref('');

    const validateForDuplicate = (newTodo: string) => {
        const isDuplicate = todoList.value.list.some(todo => todo === newTodo)
        const isValueEmpty = !newTodo;

        if (isValueEmpty) {
            errorMessage.value = 'U set empty string';
        }

        if (isDuplicate) {
            errorMessage.value = `${newTodo} is already added`;
        }

        if (!isValueEmpty && !isDuplicate) {
            errorMessage.value = '';
        }

        return {
            isDuplicate,
            isValueEmpty
        };
    }

    return {
        validateForDuplicate,
        errorMessage
    }
}
