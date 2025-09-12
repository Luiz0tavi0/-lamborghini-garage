import { Dispatch, SetStateAction } from 'react'
import { CarModel } from './../../components/CardView/props'
import { fetchGetCarData } from './../../api/getCars'

// solicitar da API
const loadCardData = async (id: number, setCardData: Dispatch<SetStateAction<CarModel | null>>) => {
    const response = await fetchGetCarData(id)
    try {
        if (response)
            setCardData(response);
    } catch (error) {
        console.error('Erro ao buscar da API:', error);
        setCardData(null);
    }
}

const handlePreviousItem = async (
    carData: CarModel|null,
    setCardData: Dispatch<SetStateAction<CarModel | null>>,
) => {
    let response = null
    try {
        if (carData && carData.id > 1) {
            const previousId = carData.id - 1
            response = await fetchGetCarData(previousId)
        }
        if (response)
            setCardData(response)

    } catch (error) {
        console.error('Erro ao chamar a API:', error);
        setCardData(null)
    }
}

const handleNextItem = async (
    carData: CarModel | null,
    setCardData: Dispatch<SetStateAction<CarModel | null>>,
) => {
    let response = null
    try {
        if (carData && carData.id < 10) {
            const nextId = carData.id + 1
            response = await fetchGetCarData(nextId)
        }
        if (response)
            setCardData(response)

    } catch (error) {
        console.error('Erro ao chamar a API:', error);
        setCardData(null)
    }
}



export { loadCardData, handlePreviousItem, handleNextItem }