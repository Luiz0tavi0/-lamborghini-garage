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

const handlePreviousItem = async () => { }

const handleNextItem = async () => { }

export { loadCardData, handlePreviousItem, handleNextItem }