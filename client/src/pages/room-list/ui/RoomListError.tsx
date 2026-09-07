interface RoomListProps {
    onClick: () => void
}

export const RoomListError = ({ onClick }: RoomListProps) => {
    return (<>
        Не удалось загрузить данные
        Произошла ошибка при загрузке списка переговорных
        <button onClick={onClick}>Попробовать еще раз</button>
    </>)
};