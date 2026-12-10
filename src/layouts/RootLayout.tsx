import { Outlet, useNavigation } from 'react-router-dom';
import { Header, Loading } from '../components';

export function RootLayout() {
  const navigation = useNavigation();

  return (
    <>
      <Header />

      {navigation.state === 'loading' ? <Loading /> : <Outlet />}
    </>
  );
}
