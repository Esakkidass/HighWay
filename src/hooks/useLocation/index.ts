import { useContext } from 'react';

import { LocationContext } from '../../context/LocationContext';

export default function useLocationContext() {
    const location = useContext(LocationContext);
    return location;
}
