import { useState, useEffect } from 'react';

// Mock проекты с расчётами для демонстрации
const getDemoProjects = () => {
  const saved = localStorage.getItem('mockProjects');
  if (saved) {
    return JSON.parse(saved);
  }

  // Создаём демо-проект с расчётами
  const demoProjects = [
    {
      id: 1,
      user_id: 1,
      name: 'Жилой блок А7 (Демо)',
      address: 'г. Екатеринбург, ул. Ленина 1',
      outdoor_temp: -32,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      floors: [
        {
          id: 1,
          project_id: 1,
          name: '1 этаж',
          floor_number: 1,
          height: 2.7,
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          project_id: 1,
          name: 'Подвал',
          floor_number: -1,
          height: 3.0,
          created_at: new Date().toISOString()
        }
      ],
      rooms: [
        {
          id: 1,
          project_id: 1,
          floor_id: 1,
          room_number: '1.01',
          name: 'Вестибюль',
          area: 45.2,
          height: 2.7,
          volume: 122.0,
          category: 'В3',
          supply_rate: 2,
          exhaust_rate: 1.5,
          supply_airflow: 250,
          exhaust_airflow: 190,
          supply_system: 'П1моп',
          exhaust_system: 'В1моп',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 2,
          project_id: 1,
          floor_id: 1,
          room_number: '1.02',
          name: 'Коридор МОП',
          area: 28.5,
          height: 2.7,
          volume: 77.0,
          category: 'В3',
          supply_rate: 1,
          exhaust_rate: 0.5,
          supply_airflow: 80,
          exhaust_airflow: 40,
          supply_system: 'П1моп',
          exhaust_system: 'В1моп',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 3,
          project_id: 1,
          floor_id: 1,
          room_number: '1.03',
          name: 'Санузел',
          area: 8.2,
          height: 2.7,
          volume: 22.1,
          category: 'В3',
          supply_rate: 0,
          exhaust_rate: 2,
          supply_airflow: 0,
          exhaust_airflow: 50,
          supply_system: '-',
          exhaust_system: 'В1моп',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 4,
          project_id: 1,
          floor_id: 2,
          room_number: 'С1',
          name: 'Насосная АПТ',
          area: 55.7,
          height: 3.0,
          volume: 167.1,
          category: 'Д',
          supply_rate: 1,
          exhaust_rate: 1,
          supply_airflow: 170,
          exhaust_airflow: 170,
          supply_system: 'П(-1)тех',
          exhaust_system: 'В(-1)тех',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 5,
          project_id: 1,
          floor_id: 2,
          room_number: 'К1',
          name: 'Венткамера',
          area: 28.3,
          height: 3.0,
          volume: 84.9,
          category: 'В4',
          supply_rate: 2,
          exhaust_rate: 2,
          supply_airflow: 170,
          exhaust_airflow: 170,
          supply_system: 'П(-1)тех',
          exhaust_system: 'В(-1)тех',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ],
      systems: [
        {
          id: 1,
          project_id: 1,
          name: 'П1моп',
          type: 'supply',
          total_flow: 330,
          flow_with_reserve: 365,
          fan_type: 'канальный',
          heater_type: 'водяной',
          silencer_type: 'со стороны помещения',
          pressure_loss: 245,
          zone: 'Межквартирные коридоры',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 2,
          project_id: 1,
          name: 'В1моп',
          type: 'exhaust',
          total_flow: 280,
          flow_with_reserve: 310,
          fan_type: 'канальный',
          heater_type: 'не требуется',
          silencer_type: 'не требуется',
          pressure_loss: 165,
          zone: 'Межквартирные коридоры',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 3,
          project_id: 1,
          name: 'П(-1)тех',
          type: 'supply',
          total_flow: 340,
          flow_with_reserve: 375,
          fan_type: 'канальный',
          heater_type: 'электрический',
          silencer_type: 'оба',
          pressure_loss: 290,
          zone: 'Технические помещения подвала',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 4,
          project_id: 1,
          name: 'В(-1)тех',
          type: 'exhaust',
          total_flow: 340,
          flow_with_reserve: 375,
          fan_type: 'канальный',
          heater_type: 'не требуется',
          silencer_type: 'со стороны улицы',
          pressure_loss: 215,
          zone: 'Технические помещения подвала',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ]
    }
  ];

  localStorage.setItem('mockProjects', JSON.stringify(demoProjects));
  return demoProjects;
};

export function useProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const mockProjects = getDemoProjects();
      setProjects(mockProjects);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (name: string, address?: string, outdoor_temp?: number) => {
    try {
      const mockProjects = getDemoProjects();
      const newProject = {
        id: mockProjects.length + 1,
        user_id: 1,
        name,
        address: address || '',
        outdoor_temp: outdoor_temp || -32,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        floors: [],
        rooms: [],
        systems: []
      };

      mockProjects.push(newProject);
      localStorage.setItem('mockProjects', JSON.stringify(mockProjects));
      await loadProjects();
      return newProject;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const deleteProject = async (id: number) => {
    try {
      const mockProjects = getDemoProjects();
      const filtered = mockProjects.filter((p: any) => p.id !== id);
      localStorage.setItem('mockProjects', JSON.stringify(filtered));
      await loadProjects();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  return {
    projects,
    loading,
    error,
    loadProjects,
    createProject,
    deleteProject,
  };
}

export function useProject(projectId: number | null) {
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]);

  const loadProject = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      const mockProjects = getDemoProjects();
      const foundProject = mockProjects.find((p: any) => p.id === projectId);
      setProject(foundProject || null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateRoom = async (roomId: number, roomData: any) => {
    try {
      const mockProjects = getDemoProjects();
      const projectIndex = mockProjects.findIndex((p: any) => p.id === projectId);
      if (projectIndex === -1) return;

      const roomIndex = mockProjects[projectIndex].rooms.findIndex((r: any) => r.id === roomId);
      if (roomIndex === -1) return;

      mockProjects[projectIndex].rooms[roomIndex] = {
        ...mockProjects[projectIndex].rooms[roomIndex],
        ...roomData,
        updated_at: new Date().toISOString()
      };

      localStorage.setItem('mockProjects', JSON.stringify(mockProjects));
      await loadProject();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const createRoom = async (roomData: any) => {
    if (!projectId) return;

    try {
      const mockProjects = getDemoProjects();
      const projectIndex = mockProjects.findIndex((p: any) => p.id === projectId);
      if (projectIndex === -1) return;

      const volume = roomData.area * roomData.height;
      const supply_airflow = Math.ceil((volume * roomData.supply_rate) / 10) * 10;
      const exhaust_airflow = Math.ceil((volume * roomData.exhaust_rate) / 10) * 10;

      const newRoom = {
        id: mockProjects[projectIndex].rooms.length + 1,
        project_id: projectId,
        ...roomData,
        volume,
        supply_airflow,
        exhaust_airflow,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      mockProjects[projectIndex].rooms.push(newRoom);
      localStorage.setItem('mockProjects', JSON.stringify(mockProjects));
      await loadProject();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  return {
    project,
    loading,
    error,
    loadProject,
    updateRoom,
    createRoom,
  };
}
