import { CarModel } from "../components/CardView/props"
import { CAR_API_BASE_URL } from "../constants/car"

interface ApiResponse {
    cars: CarModel[]
}
export const fetchGetCarData = async (id: number): Promise<CarModel | null> => {
    let carData = null;
    try {
        const response = await fetch(CAR_API_BASE_URL)

        const data: ApiResponse = await response.json()

        carData = data.cars.find((car: CarModel) => car.id === id) || null

    } catch (error) {
        console.error('Erro ao buscar dados da API:', error)
    }
    finally {
        return carData
    }


}